import { createClient, type SupabaseClient } from '@supabase/supabase-js';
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

function getSupabaseClient(): SupabaseClient | null {
  const url =
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    process.env.VITE_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    return null;
  }

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function getStorageMode(): 'supabase' | 'memory' {
  return getSupabaseClient() ? 'supabase' : 'memory';
}

export function hasEnvAdminCredentials(): boolean {
  const user = process.env.ADMIN_USERNAME?.trim();
  const pass = process.env.ADMIN_PASSWORD?.trim();
  return Boolean(user && pass);
}

// ---------------------------------------------------------------------------
// In-Memory Seeded Store (untuk preview langsung sebelum Supabase dihubungkan)
// ---------------------------------------------------------------------------
interface MemoryState {
  students: StudentRecord[];
  subjects: SubjectRecord[];
  grades: GradeRecord[];
  adminAccount: { username: string; passwordHash: string } | null;
}

function createInitialMemoryState(): MemoryState {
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

const globalForMemory = globalThis as unknown as { __smpPortalMemory?: MemoryState };
function getMemory(): MemoryState {
  if (!globalForMemory.__smpPortalMemory) {
    globalForMemory.__smpPortalMemory = createInitialMemoryState();
  }
  return globalForMemory.__smpPortalMemory;
}

// ---------------------------------------------------------------------------
// Data Access Operations (Supabase or Memory)
// ---------------------------------------------------------------------------

export async function getAdminAuthStatus(): Promise<{
  needsSetup: boolean;
  storageMode: 'supabase' | 'memory';
}> {
  const sb = getSupabaseClient();
  if (hasEnvAdminCredentials()) {
    return { needsSetup: false, storageMode: sb ? 'supabase' : 'memory' };
  }

  if (sb) {
    const { data, error } = await sb
      .from('admin_accounts')
      .select('id')
      .limit(1);
    if (error) {
      throw new Error(`Supabase error: ${error.message}`);
    }
    return {
      needsSetup: !data || data.length === 0,
      storageMode: 'supabase',
    };
  }

  const mem = getMemory();
  return {
    needsSetup: mem.adminAccount === null,
    storageMode: 'memory',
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

  const passwordHash = hashSecret(password);
  const sb = getSupabaseClient();

  if (sb) {
    const { data: existing, error: checkError } = await sb
      .from('admin_accounts')
      .select('id')
      .limit(1);
    if (checkError) {
      throw new Error(`Supabase error: ${checkError.message}`);
    }
    if (existing && existing.length > 0) {
      throw new Error('Akun admin sudah diaktifkan sebelumnya.');
    }
    const { error: insertError } = await sb.from('admin_accounts').insert({
      username: cleanUser,
      password_hash: passwordHash,
    });
    if (insertError) {
      throw new Error(`Gagal menyimpan akun admin: ${insertError.message}`);
    }
    return { username: cleanUser };
  }

  const mem = getMemory();
  if (mem.adminAccount !== null) {
    throw new Error('Akun admin sudah diaktifkan sebelumnya.');
  }
  mem.adminAccount = { username: cleanUser, passwordHash };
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

  const sb = getSupabaseClient();
  if (sb) {
    const { data, error } = await sb
      .from('admin_accounts')
      .select('username, password_hash')
      .eq('username', cleanUser)
      .maybeSingle();
    if (error || !data) return null;
    const valid = verifySecret(password, data.password_hash);
    return valid ? { username: data.username } : null;
  }

  const mem = getMemory();
  if (!mem.adminAccount) return null;
  if (
    safeEqualString(cleanUser, mem.adminAccount.username) &&
    verifySecret(password, mem.adminAccount.passwordHash)
  ) {
    return { username: mem.adminAccount.username };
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

  const sb = getSupabaseClient();
  if (sb) {
    const { data, error } = await sb
      .from('students')
      .select('id, nisn, full_name, grade_level, class_room, mother_name_hash')
      .eq('nisn', cleanNisn)
      .maybeSingle();
    if (error || !data) return null;
    if (!verifySecret(normalizedMother, data.mother_name_hash)) {
      return null;
    }
    return {
      id: data.id,
      nisn: data.nisn,
      fullName: data.full_name,
      gradeLevel: data.grade_level as GradeLevel,
      classRoom: data.class_room,
    };
  }

  const mem = getMemory();
  const student = mem.students.find((s) => s.nisn === cleanNisn);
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
  const sb = getSupabaseClient();
  if (sb) {
    const { data: studentRow, error: studentErr } = await sb
      .from('students')
      .select('id, nisn, full_name, grade_level, class_room')
      .eq('id', studentId)
      .maybeSingle();
    if (studentErr || !studentRow) return null;

    const gradeLevel = studentRow.grade_level as GradeLevel;

    const [{ data: subjectsRows, error: subErr }, { data: cohortStudents, error: cohortErr }] =
      await Promise.all([
        sb.from('subjects').select('id, code, name, sort_order').order('sort_order', { ascending: true }),
        sb.from('students').select('id, nisn, full_name, class_room').eq('grade_level', gradeLevel),
      ]);

    if (subErr || cohortErr || !subjectsRows || !cohortStudents) {
      throw new Error('Gagal memuat data nilai siswa.');
    }

    const cohortIds = cohortStudents.map((s) => s.id);
    const { data: cohortGrades, error: gradesErr } = await sb
      .from('grades')
      .select('student_id, subject_id, score')
      .in('student_id', cohortIds);

    if (gradesErr || !cohortGrades) {
      throw new Error('Gagal memuat daftar nilai angkatan.');
    }

    const cohortStudentMap = new Map(cohortStudents.map((s) => [s.id, s]));
    const resultGrades: StudentSubjectGrade[] = [];

    for (const subject of subjectsRows) {
      const subjectEntries = cohortGrades
        .filter((g) => g.subject_id === subject.id)
        .map((g) => {
          const st = cohortStudentMap.get(g.student_id);
          return {
            studentId: g.student_id,
            nisn: st?.nisn ?? '',
            fullName: st?.full_name ?? '',
            classRoom: st?.class_room ?? '',
            score: Number(g.score),
          };
        });

      const ranked = computeSubjectRanking(subjectEntries);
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
        id: studentRow.id,
        nisn: studentRow.nisn,
        fullName: studentRow.full_name,
        gradeLevel,
        classRoom: studentRow.class_room,
      },
      grades: resultGrades,
    };
  }

  // Memory fallback
  const mem = getMemory();
  const student = mem.students.find((s) => s.id === studentId);
  if (!student) return null;

  const cohortStudents = mem.students.filter((s) => s.gradeLevel === student.gradeLevel);
  const cohortMap = new Map(cohortStudents.map((s) => [s.id, s]));
  const subjects = [...mem.subjects].sort((a, b) => a.sortOrder - b.sortOrder);

  const resultGrades: StudentSubjectGrade[] = [];
  for (const subject of subjects) {
    const entries = mem.grades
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
  storageMode: 'supabase' | 'memory';
}> {
  const sb = getSupabaseClient();
  if (sb) {
    const [{ data: subjectsRows, error: subErr }, { data: studentsRows, error: stuErr }] =
      await Promise.all([
        sb.from('subjects').select('id, code, name, sort_order').order('sort_order', { ascending: true }),
        sb.from('students').select('grade_level'),
      ]);
    if (subErr || stuErr) {
      throw new Error('Gagal memuat ringkasan admin.');
    }
    const gradeCounts: Record<GradeLevel, number> = { 7: 0, 8: 0, 9: 0 };
    for (const row of studentsRows ?? []) {
      if (row.grade_level === 7 || row.grade_level === 8 || row.grade_level === 9) {
        gradeCounts[row.grade_level as GradeLevel]++;
      }
    }
    return {
      subjects: (subjectsRows ?? []).map((s) => ({
        id: s.id,
        code: s.code,
        name: s.name,
        sortOrder: s.sort_order,
      })),
      gradeCounts,
      storageMode: 'supabase',
    };
  }

  const mem = getMemory();
  const gradeCounts: Record<GradeLevel, number> = { 7: 0, 8: 0, 9: 0 };
  for (const s of mem.students) {
    gradeCounts[s.gradeLevel]++;
  }
  return {
    subjects: [...mem.subjects].sort((a, b) => a.sortOrder - b.sortOrder),
    gradeCounts,
    storageMode: 'memory',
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
  const sb = getSupabaseClient();
  if (sb) {
    const [{ data: subRow, error: subErr }, { data: stuRows, error: stuErr }] = await Promise.all([
      sb.from('subjects').select('id, code, name, sort_order').eq('id', subjectId).maybeSingle(),
      sb.from('students').select('id, nisn, full_name, class_room').eq('grade_level', gradeLevel),
    ]);
    if (subErr || !subRow) {
      throw new Error('Mata pelajaran tidak ditemukan.');
    }
    if (stuErr) {
      throw new Error('Gagal memuat data siswa.');
    }
    const studentIds = (stuRows ?? []).map((s) => s.id);
    let gradeRows: Array<{ student_id: string; score: number }> = [];
    if (studentIds.length > 0) {
      const { data: gData, error: gErr } = await sb
        .from('grades')
        .select('student_id, score')
        .eq('subject_id', subjectId)
        .in('student_id', studentIds);
      if (gErr) {
        throw new Error('Gagal memuat nilai mata pelajaran.');
      }
      gradeRows = gData ?? [];
    }

    const stuMap = new Map((stuRows ?? []).map((s) => [s.id, s]));
    const entries = gradeRows
      .filter((g) => stuMap.has(g.student_id))
      .map((g) => {
        const st = stuMap.get(g.student_id)!;
        return {
          studentId: st.id,
          nisn: st.nisn,
          fullName: st.full_name,
          classRoom: st.class_room,
          score: Number(g.score),
        };
      });

    const rankings = computeSubjectRanking(entries);
    return {
      subject: {
        id: subRow.id,
        code: subRow.code,
        name: subRow.name,
        sortOrder: subRow.sort_order,
      },
      gradeLevel,
      totalStudents: rankings.length,
      rankings,
    };
  }

  const mem = getMemory();
  const subject = mem.subjects.find((s) => s.id === subjectId);
  if (!subject) {
    throw new Error('Mata pelajaran tidak ditemukan.');
  }
  const cohortStudents = mem.students.filter((s) => s.gradeLevel === gradeLevel);
  const stuMap = new Map(cohortStudents.map((s) => [s.id, s]));
  const entries = mem.grades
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
  const sb = getSupabaseClient();
  if (sb) {
    const { data: stuRows, error: stuErr } = await sb
      .from('students')
      .select('id, nisn, full_name, grade_level, class_room')
      .eq('grade_level', gradeLevel)
      .order('class_room', { ascending: true })
      .order('full_name', { ascending: true });
    if (stuErr) {
      throw new Error('Gagal memuat daftar siswa.');
    }
    const ids = (stuRows ?? []).map((s) => s.id);
    const scoresByStudent = new Map<string, Record<string, number>>();
    if (ids.length > 0) {
      const { data: gRows, error: gErr } = await sb
        .from('grades')
        .select('student_id, subject_id, score')
        .in('student_id', ids);
      if (gErr) {
        throw new Error('Gagal memuat nilai siswa.');
      }
      for (const g of gRows ?? []) {
        const existing = scoresByStudent.get(g.student_id) ?? {};
        existing[g.subject_id] = Number(g.score);
        scoresByStudent.set(g.student_id, existing);
      }
    }

    return (stuRows ?? []).map((s) => ({
      id: s.id,
      nisn: s.nisn,
      fullName: s.full_name,
      gradeLevel: s.grade_level as GradeLevel,
      classRoom: s.class_room,
      scores: scoresByStudent.get(s.id) ?? {},
    }));
  }

  const mem = getMemory();
  return mem.students
    .filter((s) => s.gradeLevel === gradeLevel)
    .sort((a, b) => a.classRoom.localeCompare(b.classRoom) || a.fullName.localeCompare(b.fullName, 'id'))
    .map((s) => {
      const scores: Record<string, number> = {};
      for (const g of mem.grades) {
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

  const sb = getSupabaseClient();
  if (sb) {
    let studentId = input.id;
    let existingHash: string | undefined;

    if (studentId) {
      const { data: existing } = await sb
        .from('students')
        .select('id, mother_name_hash')
        .eq('id', studentId)
        .maybeSingle();
      existingHash = existing?.mother_name_hash;
    } else {
      const { data: existingByNisn } = await sb
        .from('students')
        .select('id, mother_name_hash')
        .eq('nisn', nisn)
        .maybeSingle();
      if (existingByNisn) {
        studentId = existingByNisn.id;
        existingHash = existingByNisn.mother_name_hash;
      }
    }

    const normalizedMother = input.motherName ? normalizeMotherName(input.motherName) : '';
    const motherNameHash = normalizedMother ? hashSecret(normalizedMother) : existingHash;

    if (!motherNameHash) {
      throw new Error('Nama ibu kandung wajib diisi untuk siswa baru.');
    }

    if (studentId) {
      const { error: updErr } = await sb
        .from('students')
        .update({
          nisn,
          full_name: fullName,
          grade_level: gradeLevel,
          class_room: classRoom,
          mother_name_hash: motherNameHash,
          updated_at: new Date().toISOString(),
        })
        .eq('id', studentId);
      if (updErr) throw new Error(`Gagal memperbarui siswa: ${updErr.message}`);
    } else {
      const { data: insData, error: insErr } = await sb
        .from('students')
        .insert({
          nisn,
          full_name: fullName,
          grade_level: gradeLevel,
          class_room: classRoom,
          mother_name_hash: motherNameHash,
        })
        .select('id')
        .single();
      if (insErr || !insData) throw new Error(`Gagal menambah siswa: ${insErr?.message}`);
      studentId = insData.id;
    }

    if (validatedScores.length > 0 && studentId) {
      const upsertRows = validatedScores.map((s) => ({
        student_id: studentId,
        subject_id: s.subjectId,
        score: s.score,
        updated_at: new Date().toISOString(),
      }));
      const { error: gErr } = await sb
        .from('grades')
        .upsert(upsertRows, { onConflict: 'student_id,subject_id' });
      if (gErr) throw new Error(`Gagal menyimpan nilai: ${gErr.message}`);
    }

    return { id: studentId!, nisn, fullName, gradeLevel, classRoom };
  }

  // Memory fallback
  const mem = getMemory();
  let existingIndex = input.id
    ? mem.students.findIndex((s) => s.id === input.id)
    : mem.students.findIndex((s) => s.nisn === nisn);

  const duplicateNisn = mem.students.find(
    (s, idx) => s.nisn === nisn && idx !== existingIndex
  );
  if (duplicateNisn) {
    throw new Error(`NISN ${nisn} sudah terdaftar pada siswa lain.`);
  }

  const normalizedMother = input.motherName ? normalizeMotherName(input.motherName) : '';
  let studentId: string;

  if (existingIndex >= 0) {
    const prev = mem.students[existingIndex];
    studentId = prev.id;
    mem.students[existingIndex] = {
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
    mem.students.push({
      id: studentId,
      nisn,
      fullName,
      gradeLevel,
      classRoom,
      motherNameHash: hashSecret(normalizedMother),
    });
  }

  for (const item of validatedScores) {
    const gIdx = mem.grades.findIndex(
      (g) => g.studentId === studentId && g.subjectId === item.subjectId
    );
    if (gIdx >= 0) {
      mem.grades[gIdx].score = item.score;
    } else {
      mem.grades.push({ studentId, subjectId: item.subjectId, score: item.score });
    }
  }

  return { id: studentId, nisn, fullName, gradeLevel, classRoom };
}

export async function deleteStudentById(studentId: string): Promise<void> {
  const sb = getSupabaseClient();
  if (sb) {
    const { error } = await sb.from('students').delete().eq('id', studentId);
    if (error) throw new Error(`Gagal menghapus siswa: ${error.message}`);
    return;
  }

  const mem = getMemory();
  mem.students = mem.students.filter((s) => s.id !== studentId);
  mem.grades = mem.grades.filter((g) => g.studentId !== studentId);
}

export async function createSubject(code: string, name: string): Promise<SubjectRecord> {
  const cleanCode = code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  const cleanName = name.trim();
  if (!cleanCode || !cleanName) {
    throw new Error('Kode dan nama mata pelajaran wajib diisi.');
  }

  const sb = getSupabaseClient();
  if (sb) {
    const { data: allSubs } = await sb.from('subjects').select('sort_order');
    const maxSort = (allSubs ?? []).reduce((m, r) => Math.max(m, r.sort_order ?? 0), 0);
    const { data, error } = await sb
      .from('subjects')
      .insert({ code: cleanCode, name: cleanName, sort_order: maxSort + 1 })
      .select('id, code, name, sort_order')
      .single();
    if (error || !data) {
      throw new Error(`Gagal menambah mata pelajaran: ${error?.message}`);
    }
    return { id: data.id, code: data.code, name: data.name, sortOrder: data.sort_order };
  }

  const mem = getMemory();
  if (
    mem.subjects.some(
      (s) => s.code.toLowerCase() === cleanCode.toLowerCase() || s.name.toLowerCase() === cleanName.toLowerCase()
    )
  ) {
    throw new Error('Kode atau nama mata pelajaran sudah terdaftar.');
  }
  const maxSort = mem.subjects.reduce((m, s) => Math.max(m, s.sortOrder), 0);
  const created: SubjectRecord = {
    id: `sub-${crypto.randomUUID().slice(0, 8)}`,
    code: cleanCode,
    name: cleanName,
    sortOrder: maxSort + 1,
  };
  mem.subjects.push(created);
  return created;
}

export async function deleteSubjectById(subjectId: string): Promise<void> {
  const sb = getSupabaseClient();
  if (sb) {
    const { error } = await sb.from('subjects').delete().eq('id', subjectId);
    if (error) throw new Error(`Gagal menghapus mata pelajaran: ${error.message}`);
    return;
  }
  const mem = getMemory();
  mem.subjects = mem.subjects.filter((s) => s.id !== subjectId);
  mem.grades = mem.grades.filter((g) => g.subjectId !== subjectId);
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

  // Ensure all subjects referenced in rows exist
  const sb = getSupabaseClient();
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

  // Track existing NISNs for count accuracy
  const existingNisnSet = new Set<string>();
  if (sb) {
    const { data: existingStu } = await sb.from('students').select('nisn');
    for (const st of existingStu ?? []) existingNisnSet.add(st.nisn);
  } else {
    for (const st of getMemory().students) existingNisnSet.add(st.nisn);
  }

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const rowNumber = i + 2; // 1-based header + data row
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
