import crypto from 'node:crypto';
import { hashSecret, normalizeMotherName, safeEqualString, verifySecret } from './crypto.ts';
import { INITIAL_STUDENT_RECORDS } from './initial-records.ts';
import { computeSubjectRanking, type RankedScoreEntry } from './ranking.ts';

export type GradeLevel = 7 | 8 | 9;

export interface StudentRecord {
  id: string;
  nisn: string;
  fullName: string;
  gradeLevel: GradeLevel;
  classRoom: string;
  motherNameHash: string;
}

export interface PublicStudentProfile {
  id: string;
  nisn: string;
  fullName: string;
  gradeLevel: GradeLevel;
  classRoom: string;
}

export interface SubjectRecord {
  id: string;
  code: string;
  name: string;
  sortOrder: number;
}

export interface GradeRecord {
  studentId: string;
  subjectId: string;
  score: number;
}

export interface StudentSubjectGrade {
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  score: number;
  rank: number;
  totalInGrade: number;
}

export interface StudentDashboardData {
  student: PublicStudentProfile;
  grades: StudentSubjectGrade[];
}

export interface AdminStudentWithGrades extends PublicStudentProfile {
  scores: Record<string, number>;
}

export interface ImportRowInput {
  nisn: string;
  fullName: string;
  classRoom: string;
  gradeLevel?: number;
  motherName?: string;
  scores: Record<string, number>;
}

export interface ImportResult {
  importedStudents: number;
  updatedStudents: number;
  importedGrades: number;
  createdSubjects: string[];
  errors: Array<{ row: number; nisn?: string; message: string }>;
}

const CANONICAL_CLASSES = [
  'VII - Ibnu',
  'VII - Asma',
  'VIII - Ubay',
  'VIII - Sumayyah',
  'IX - Zubair',
  'IX - Khaula',
] as const;

function normalizeClassRoom(raw: string): string {
  const collapsed = raw.trim().replace(/\s*-\s*/g, ' - ').replace(/\s+/g, ' ');
  const found = CANONICAL_CLASSES.find(
    (c) => c.toLowerCase() === collapsed.toLowerCase()
  );
  return found ?? collapsed;
}

function inferGradeLevelFromClassRoom(classRoom: string): GradeLevel | null {
  const s = classRoom.trim();
  if (/^viii(?:\b|[\s-])/i.test(s) || /^8/.test(s)) return 8;
  if (/^vii(?:\b|[\s-])/i.test(s) || /^7/.test(s)) return 7;
  if (/^ix(?:\b|[\s-])/i.test(s) || /^9/.test(s)) return 9;
  return null;
}

export function getStorageMode(): 'server' {
  return 'server';
}

export function hasEnvAdminCredentials(): boolean {
  const user = process.env.ADMIN_USERNAME?.trim();
  const pass = process.env.ADMIN_PASSWORD?.trim();
  return Boolean(user && pass);
}

interface StoreState {
  students: StudentRecord[];
  subjects: SubjectRecord[];
  grades: GradeRecord[];
  adminAccount: { username: string; passwordHash: string } | null;
}

function createInitialState(): StoreState {
  const subjects: SubjectRecord[] = [
    { id: 'sub-inf', code: 'INF', name: 'Informatika', sortOrder: 1 },
    { id: 'sub-wp', code: 'WP', name: 'Web Programming', sortOrder: 2 },
  ];

  const students: StudentRecord[] = [];
  const grades: GradeRecord[] = [];

  for (const entry of INITIAL_STUDENT_RECORDS) {
    students.push({
      id: entry.id,
      nisn: entry.nisn,
      fullName: entry.fullName,
      gradeLevel: entry.gradeLevel,
      classRoom: entry.classRoom,
      motherNameHash: entry.motherNameHash,
    });
    for (const [subjectId, score] of Object.entries(entry.scores)) {
      grades.push({ studentId: entry.id, subjectId, score });
    }
  }

  return {
    students,
    subjects,
    grades,
    adminAccount: null,
  };
}

const globalForStore = globalThis as unknown as { __smpPortalStore?: StoreState };
function getStore(): StoreState {
  if (!globalForStore.__smpPortalStore) {
    globalForStore.__smpPortalStore = createInitialState();
  }
  return globalForStore.__smpPortalStore;
}

export async function getAdminAuthStatus(): Promise<{
  needsSetup: boolean;
  storageMode: 'server';
}> {
  if (hasEnvAdminCredentials()) {
    return { needsSetup: false, storageMode: 'server' };
  }
  const store = getStore();
  return {
    needsSetup: store.adminAccount === null,
    storageMode: 'server',
  };
}

export async function claimInitialAdmin(
  username: string,
  password: string
): Promise<{ username: string }> {
  const cleanUser = username.trim();
  if (!cleanUser || cleanUser.length < 3) {
    throw new Error('Username admin minimal 3 karakter.');
  }
  if (!password || password.length < 6) {
    throw new Error('Password admin minimal 6 karakter.');
  }
  if (hasEnvAdminCredentials()) {
    throw new Error('Akun admin sudah dikonfigurasi melalui Environment Variables.');
  }

  const store = getStore();
  if (store.adminAccount !== null) {
    throw new Error('Akun admin sudah diaktifkan sebelumnya.');
  }

  store.adminAccount = {
    username: cleanUser,
    passwordHash: hashSecret(password),
  };
  return { username: cleanUser };
}

export async function authenticateAdmin(
  username: string,
  password: string
): Promise<{ username: string } | null> {
  const cleanUser = username.trim();
  if (!cleanUser || !password) return null;

  const envUser = process.env.ADMIN_USERNAME?.trim();
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (envUser && envPass) {
    if (safeEqualString(cleanUser, envUser) && safeEqualString(password, envPass)) {
      return { username: envUser };
    }
    return null;
  }

  const store = getStore();
  if (!store.adminAccount) return null;
  if (
    safeEqualString(cleanUser, store.adminAccount.username) &&
    verifySecret(password, store.adminAccount.passwordHash)
  ) {
    return { username: store.adminAccount.username };
  }
  return null;
}

export async function authenticateStudent(
  nisn: string,
  motherName: string
): Promise<PublicStudentProfile | null> {
  const cleanNisn = nisn.trim();
  const normalizedMother = normalizeMotherName(motherName);
  if (!cleanNisn || !normalizedMother) return null;

  const store = getStore();
  const student = store.students.find((s) => s.nisn === cleanNisn);
  if (!student) return null;
  if (!verifySecret(normalizedMother, student.motherNameHash)) {
    return null;
  }
  return {
    id: student.id,
    nisn: student.nisn,
    fullName: student.fullName,
    gradeLevel: student.gradeLevel,
    classRoom: student.classRoom,
  };
}

export async function getStudentDashboard(studentId: string): Promise<StudentDashboardData | null> {
  const store = getStore();
  const student = store.students.find((s) => s.id === studentId);
  if (!student) return null;

  const cohortStudents = store.students.filter((s) => s.gradeLevel === student.gradeLevel);
  const cohortMap = new Map(cohortStudents.map((s) => [s.id, s]));
  const subjects = [...store.subjects].sort((a, b) => a.sortOrder - b.sortOrder);

  const resultGrades: StudentSubjectGrade[] = [];
  for (const subject of subjects) {
    const entries = store.grades
      .filter((g) => g.subjectId === subject.id && cohortMap.has(g.studentId))
      .map((g) => {
        const st = cohortMap.get(g.studentId)!;
        return {
          studentId: st.id,
          nisn: st.nisn,
          fullName: st.fullName,
          classRoom: st.classRoom,
          score: g.score,
        };
      });

    const ranked = computeSubjectRanking(entries);
    const myEntry = ranked.find((r) => r.studentId === studentId);
    if (myEntry) {
      resultGrades.push({
        subjectId: subject.id,
        subjectCode: subject.code,
        subjectName: subject.name,
        score: myEntry.score,
        rank: myEntry.rank,
        totalInGrade: ranked.length,
      });
    }
  }

  return {
    student: {
      id: student.id,
      nisn: student.nisn,
      fullName: student.fullName,
      gradeLevel: student.gradeLevel,
      classRoom: student.classRoom,
    },
    grades: resultGrades,
  };
}

export async function getAdminOverview(): Promise<{
  subjects: SubjectRecord[];
  gradeCounts: Record<GradeLevel, number>;
  storageMode: 'server';
}> {
  const store = getStore();
  const gradeCounts: Record<GradeLevel, number> = { 7: 0, 8: 0, 9: 0 };
  for (const s of store.students) {
    gradeCounts[s.gradeLevel]++;
  }
  return {
    subjects: [...store.subjects].sort((a, b) => a.sortOrder - b.sortOrder),
    gradeCounts,
    storageMode: 'server',
  };
}

export async function getAdminSubjectRankings(
  gradeLevel: GradeLevel,
  subjectId: string
): Promise<{
  subject: SubjectRecord;
  gradeLevel: GradeLevel;
  totalStudents: number;
  rankings: RankedScoreEntry[];
}> {
  const store = getStore();
  const subject = store.subjects.find((s) => s.id === subjectId);
  if (!subject) {
    throw new Error('Mata pelajaran tidak ditemukan.');
  }

  const cohortStudents = store.students.filter((s) => s.gradeLevel === gradeLevel);
  const stuMap = new Map(cohortStudents.map((s) => [s.id, s]));
  const entries = store.grades
    .filter((g) => g.subjectId === subjectId && stuMap.has(g.studentId))
    .map((g) => {
      const st = stuMap.get(g.studentId)!;
      return {
        studentId: st.id,
        nisn: st.nisn,
        fullName: st.fullName,
        classRoom: st.classRoom,
        score: g.score,
      };
    });

  const rankings = computeSubjectRanking(entries);
  return {
    subject,
    gradeLevel,
    totalStudents: rankings.length,
    rankings,
  };
}

export async function getAdminStudents(gradeLevel: GradeLevel): Promise<AdminStudentWithGrades[]> {
  const store = getStore();
  return store.students
    .filter((s) => s.gradeLevel === gradeLevel)
    .sort((a, b) => a.classRoom.localeCompare(b.classRoom) || a.fullName.localeCompare(b.fullName, 'id'))
    .map((s) => {
      const scores: Record<string, number> = {};
      for (const g of store.grades) {
        if (g.studentId === s.id) {
          scores[g.subjectId] = g.score;
        }
      }
      return {
        id: s.id,
        nisn: s.nisn,
        fullName: s.fullName,
        gradeLevel: s.gradeLevel,
        classRoom: s.classRoom,
        scores,
      };
    });
}

export async function upsertStudentWithScores(input: {
  id?: string;
  nisn: string;
  fullName: string;
  gradeLevel: GradeLevel;
  classRoom: string;
  motherName?: string;
  scores: Record<string, number>;
}): Promise<PublicStudentProfile> {
  const nisn = input.nisn.trim();
  const fullName = input.fullName.trim();
  const classRoom = normalizeClassRoom(input.classRoom);
  const gradeLevel = input.gradeLevel;

  if (!nisn) throw new Error('NISN wajib diisi.');
  if (!fullName) throw new Error('Nama lengkap siswa wajib diisi.');
  if (gradeLevel !== 7 && gradeLevel !== 8 && gradeLevel !== 9) {
    throw new Error('Jenjang kelas harus 7, 8, atau 9.');
  }
  if (!classRoom) throw new Error('Rombel/Kelas wajib diisi (contoh: VII - Ibnu).');

  const validatedScores: Array<{ subjectId: string; score: number }> = [];
  for (const [subjectId, rawVal] of Object.entries(input.scores ?? {})) {
    if (rawVal === null || rawVal === undefined || Number.isNaN(Number(rawVal))) continue;
    const num = Number(rawVal);
    if (num < 0 || num > 100) {
      throw new Error('Nilai mata pelajaran harus berada di antara 0 hingga 100.');
    }
    validatedScores.push({ subjectId, score: Math.round(num * 100) / 100 });
  }

  const store = getStore();
  const existingIndex = input.id
    ? store.students.findIndex((s) => s.id === input.id)
    : store.students.findIndex((s) => s.nisn === nisn);

  const duplicateNisn = store.students.find(
    (s, idx) => s.nisn === nisn && idx !== existingIndex
  );
  if (duplicateNisn) {
    throw new Error(`NISN ${nisn} sudah terdaftar pada siswa lain.`);
  }

  const normalizedMother = input.motherName ? normalizeMotherName(input.motherName) : '';
  let studentId: string;

  if (existingIndex >= 0) {
    const prev = store.students[existingIndex];
    studentId = prev.id;
    store.students[existingIndex] = {
      ...prev,
      nisn,
      fullName,
      gradeLevel,
      classRoom,
      motherNameHash: normalizedMother ? hashSecret(normalizedMother) : prev.motherNameHash,
    };
  } else {
    if (!normalizedMother) {
      throw new Error('Nama ibu kandung wajib diisi untuk siswa baru.');
    }
    studentId = `stu-${crypto.randomUUID()}`;
    store.students.push({
      id: studentId,
      nisn,
      fullName,
      gradeLevel,
      classRoom,
      motherNameHash: hashSecret(normalizedMother),
    });
  }

  for (const item of validatedScores) {
    const gIdx = store.grades.findIndex(
      (g) => g.studentId === studentId && g.subjectId === item.subjectId
    );
    if (gIdx >= 0) {
      store.grades[gIdx].score = item.score;
    } else {
      store.grades.push({ studentId, subjectId: item.subjectId, score: item.score });
    }
  }

  return { id: studentId, nisn, fullName, gradeLevel, classRoom };
}

export async function deleteStudentById(studentId: string): Promise<void> {
  const store = getStore();
  store.students = store.students.filter((s) => s.id !== studentId);
  store.grades = store.grades.filter((g) => g.studentId !== studentId);
}

export async function createSubject(code: string, name: string): Promise<SubjectRecord> {
  const cleanCode = code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  const cleanName = name.trim();
  if (!cleanCode || !cleanName) {
    throw new Error('Kode dan nama mata pelajaran wajib diisi.');
  }

  const store = getStore();
  if (
    store.subjects.some(
      (s) => s.code.toLowerCase() === cleanCode.toLowerCase() || s.name.toLowerCase() === cleanName.toLowerCase()
    )
  ) {
    throw new Error('Kode atau nama mata pelajaran sudah terdaftar.');
  }
  const maxSort = store.subjects.reduce((m, s) => Math.max(m, s.sortOrder), 0);
  const created: SubjectRecord = {
    id: `sub-${crypto.randomUUID().slice(0, 8)}`,
    code: cleanCode,
    name: cleanName,
    sortOrder: maxSort + 1,
  };
  store.subjects.push(created);
  return created;
}

export async function deleteSubjectById(subjectId: string): Promise<void> {
  const store = getStore();
  store.subjects = store.subjects.filter((s) => s.id !== subjectId);
  store.grades = store.grades.filter((g) => g.subjectId !== subjectId);
}

function makeSubjectCode(name: string, existingCodes: Set<string>): string {
  const letters = name
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, '')
    .split(/\s+/)
    .filter(Boolean);
  let base =
    letters.length > 1
      ? letters.map((w) => w[0]).join('').slice(0, 6)
      : (letters[0] ?? 'MAPEL').slice(0, 5);
  if (!base) base = 'MAPEL';
  let candidate = base;
  let counter = 2;
  while (existingCodes.has(candidate)) {
    candidate = `${base}${counter}`;
    counter++;
  }
  existingCodes.add(candidate);
  return candidate;
}

export async function bulkImportRows(rows: ImportRowInput[]): Promise<ImportResult> {
  const result: ImportResult = {
    importedStudents: 0,
    updatedStudents: 0,
    importedGrades: 0,
    createdSubjects: [],
    errors: [],
  };

  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error('Tidak ada baris data yang dikirim untuk diimpor.');
  }

  const overview = await getAdminOverview();
  const subjectByKey = new Map<string, SubjectRecord>();
  const existingCodes = new Set<string>();
  for (const s of overview.subjects) {
    subjectByKey.set(s.name.trim().toLowerCase(), s);
    subjectByKey.set(s.code.trim().toLowerCase(), s);
    existingCodes.add(s.code.toUpperCase());
  }

  for (const row of rows) {
    for (const rawKey of Object.keys(row.scores ?? {})) {
      const key = rawKey.trim().toLowerCase();
      if (!key) continue;
      if (!subjectByKey.has(key)) {
        const cleanName = rawKey.trim();
        const code = makeSubjectCode(cleanName, existingCodes);
        const created = await createSubject(code, cleanName);
        subjectByKey.set(created.name.toLowerCase(), created);
        subjectByKey.set(created.code.toLowerCase(), created);
        result.createdSubjects.push(created.name);
      }
    }
  }

  const existingNisnSet = new Set<string>(
    getStore().students.map((st) => st.nisn)
  );

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const rowNumber = i + 2;
    try {
      const nisn = String(row.nisn ?? '').trim();
      const fullName = String(row.fullName ?? '').trim();
      const classRoom = normalizeClassRoom(String(row.classRoom ?? ''));

      let gradeLevel = Number(row.gradeLevel);
      if (![7, 8, 9].includes(gradeLevel)) {
        const inferred = inferGradeLevelFromClassRoom(classRoom);
        if (inferred) {
          gradeLevel = inferred;
        }
      }

      if (!nisn || !fullName || !classRoom || ![7, 8, 9].includes(gradeLevel)) {
        result.errors.push({
          row: rowNumber,
          nisn,
          message: 'NISN, Nama Siswa, dan Kelas (misal VII - Ibnu, VIII - Ubay, IX - Zubair) wajib valid.',
        });
        continue;
      }

      const mappedScores: Record<string, number> = {};
      for (const [subKey, rawScore] of Object.entries(row.scores ?? {})) {
        if (rawScore === null || rawScore === undefined || String(rawScore).trim() === '') continue;
        const num = Number(rawScore);
        if (Number.isNaN(num) || num < 0 || num > 100) {
          throw new Error(`Nilai "${subKey}" tidak valid (${rawScore}). Harus 0–100.`);
        }
        const subject = subjectByKey.get(subKey.trim().toLowerCase());
        if (subject) {
          mappedScores[subject.id] = num;
        }
      }

      const wasExisting = existingNisnSet.has(nisn);
      await upsertStudentWithScores({
        nisn,
        fullName,
        gradeLevel: gradeLevel as GradeLevel,
        classRoom,
        motherName: row.motherName,
        scores: mappedScores,
      });

      if (wasExisting) {
        result.updatedStudents++;
      } else {
        result.importedStudents++;
        existingNisnSet.add(nisn);
      }
      result.importedGrades += Object.keys(mappedScores).length;
    } catch (err) {
      result.errors.push({
        row: rowNumber,
        nisn: row.nisn,
        message: err instanceof Error ? err.message : 'Gagal memproses baris.',
      });
    }
  }

  return result;
}
