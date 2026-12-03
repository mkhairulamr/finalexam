import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Download,
  FileSpreadsheet,
  LogOut,
  Pencil,
  Plus,
  Printer,
  Search,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import {
  createAdminSubject,
  deleteAdminStudent,
  deleteAdminSubject,
  fetchAdminOverview,
  fetchAdminRankings,
  fetchAdminStudents,
  importAdminRows,
  saveAdminStudent,
} from '../lib/api';
import {
  downloadImportTemplateCsv,
  exportRankingsCsv,
  exportStudentsCsv,
  parseSpreadsheetFile,
} from '../lib/spreadsheet';
import type {
  AdminOverviewResponse,
  AdminRankingsResponse,
  AdminStudentItem,
  GradeLevel,
  ImportResult,
  ImportRowInput,
} from '../types';

interface AdminDashboardProps {
  token: string;
  username: string;
  onLogout: () => void;
}

type AdminSection = 'rankings' | 'students' | 'import' | 'subjects';

const CLASS_ROOMS_BY_GRADE: Record<GradeLevel, string[]> = {
  7: ['VII - Ibnu', 'VII - Asma'],
  8: ['VIII - Ubay', 'VIII - Sumayyah'],
  9: ['IX - Zubair', 'IX - Khaula'],
};

export function AdminDashboard({
  token,
  username,
  onLogout,
}: AdminDashboardProps) {
  const [activeSection, setActiveSection] = useState<AdminSection>('rankings');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>(7);

  // Overview
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [overviewError, setOverviewError] = useState<string | null>(null);

  // Rankings view
  const [rankingsData, setRankingsData] = useState<AdminRankingsResponse | null>(
    null
  );
  const [rankingsLoading, setRankingsLoading] = useState(false);
  const [rankingSearch, setRankingSearch] = useState('');
  const [rombelFilter, setRombelFilter] = useState('ALL');

  // Students management view
  const [students, setStudents] = useState<AdminStudentItem[]>([]);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [studentSearch, setStudentSearch] = useState('');

  // Add/Edit Student Modal
  const [studentModalOpen, setStudentModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<AdminStudentItem | null>(
    null
  );
  const [formNisn, setFormNisn] = useState('');
  const [formName, setFormName] = useState('');
  const [formGrade, setFormGrade] = useState<GradeLevel>(7);
  const [formClassRoom, setFormClassRoom] = useState('');
  const [formMotherName, setFormMotherName] = useState('');
  const [formScores, setFormScores] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [formSaving, setFormSaving] = useState(false);

  // Delete confirmation modal
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'student' | 'subject';
    id: string;
    label: string;
  } | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Import CSV/Excel
  const [parsedImportRows, setParsedImportRows] = useState<ImportRowInput[]>([]);
  const [importFileName, setImportFileName] = useState<string>('');
  const [importError, setImportError] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);

  // Subject add form
  const [newSubCode, setNewSubCode] = useState('');
  const [newSubName, setNewSubName] = useState('');
  const [subjectError, setSubjectError] = useState<string | null>(null);
  const [subjectSaving, setSubjectSaving] = useState(false);

  async function refreshOverview(preferredSubjectId?: string) {
    setOverviewError(null);
    try {
      const ov = await fetchAdminOverview(token);
      setOverview(ov);
      if (ov.subjects.length > 0) {
        const keepId =
          preferredSubjectId &&
          ov.subjects.some((s) => s.id === preferredSubjectId)
            ? preferredSubjectId
            : selectedSubjectId &&
                ov.subjects.some((s) => s.id === selectedSubjectId)
              ? selectedSubjectId
              : ov.subjects[0].id;
        setSelectedSubjectId(keepId);
      } else {
        setSelectedSubjectId('');
      }
    } catch (err) {
      setOverviewError(
        err instanceof Error ? err.message : 'Gagal memuat data master.'
      );
    }
  }

  async function refreshRankings(g: GradeLevel, subId: string) {
    if (!subId) {
      setRankingsData(null);
      return;
    }
    setRankingsLoading(true);
    try {
      const res = await fetchAdminRankings(token, g, subId);
      setRankingsData(res);
      setRombelFilter('ALL');
    } catch {
      setRankingsData(null);
    } finally {
      setRankingsLoading(false);
    }
  }

  async function refreshStudents(g: GradeLevel) {
    setStudentsLoading(true);
    try {
      const res = await fetchAdminStudents(token, g);
      setStudents(res.students);
    } catch {
      setStudents([]);
    } finally {
      setStudentsLoading(false);
    }
  }

  useEffect(() => {
    refreshOverview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (activeSection === 'rankings' && selectedSubjectId) {
      refreshRankings(gradeLevel, selectedSubjectId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSection, gradeLevel, selectedSubjectId]);

  useEffect(() => {
    if (activeSection === 'students') {
      refreshStudents(gradeLevel);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSection, gradeLevel]);

  const availableRombels = useMemo(() => {
    const set = new Set<string>(CLASS_ROOMS_BY_GRADE[gradeLevel]);
    if (rankingsData) {
      for (const r of rankingsData.rankings) set.add(r.classRoom);
    }
    return Array.from(set);
  }, [gradeLevel, rankingsData]);

  const filteredRankings = useMemo(() => {
    if (!rankingsData) return [];
    const q = rankingSearch.trim().toLowerCase();
    return rankingsData.rankings.filter((r) => {
      if (rombelFilter !== 'ALL' && r.classRoom !== rombelFilter) return false;
      if (!q) return true;
      return (
        r.fullName.toLowerCase().includes(q) ||
        r.nisn.toLowerCase().includes(q) ||
        r.classRoom.toLowerCase().includes(q)
      );
    });
  }, [rankingsData, rankingSearch, rombelFilter]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.nisn.toLowerCase().includes(q) ||
        s.classRoom.toLowerCase().includes(q)
    );
  }, [students, studentSearch]);

  function openAddStudentModal() {
    setEditingStudent(null);
    setFormNisn('');
    setFormName('');
    setFormGrade(gradeLevel);
    setFormClassRoom(CLASS_ROOMS_BY_GRADE[gradeLevel][0]);
    setFormMotherName('');
    const initialScores: Record<string, string> = {};
    for (const sub of overview?.subjects ?? []) {
      initialScores[sub.id] = '';
    }
    setFormScores(initialScores);
    setFormError(null);
    setStudentModalOpen(true);
  }

  function openEditStudentModal(student: AdminStudentItem) {
    setEditingStudent(student);
    setFormNisn(student.nisn);
    setFormName(student.fullName);
    setFormGrade(student.gradeLevel);
    setFormClassRoom(student.classRoom);
    setFormMotherName('');
    const initialScores: Record<string, string> = {};
    for (const sub of overview?.subjects ?? []) {
      const val = student.scores[sub.id];
      initialScores[sub.id] = val !== undefined ? String(val) : '';
    }
    setFormScores(initialScores);
    setFormError(null);
    setStudentModalOpen(true);
  }

  async function handleSaveStudent(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);

    const numericScores: Record<string, number> = {};
    for (const [subId, raw] of Object.entries(formScores)) {
      const trimmed = raw.trim();
      if (!trimmed) continue;
      const num = Number(trimmed);
      if (Number.isNaN(num) || num < 0 || num > 100) {
        setFormError('Setiap nilai mata pelajaran harus antara 0 sampai 100.');
        return;
      }
      numericScores[subId] = num;
    }

    setFormSaving(true);
    try {
      await saveAdminStudent(token, {
        id: editingStudent?.id,
        nisn: formNisn,
        fullName: formName,
        gradeLevel: formGrade,
        classRoom: formClassRoom,
        motherName: formMotherName.trim() || undefined,
        scores: numericScores,
      });
      setStudentModalOpen(false);
      await refreshOverview();
      if (formGrade === gradeLevel) {
        await refreshStudents(gradeLevel);
      } else {
        setGradeLevel(formGrade);
      }
      if (selectedSubjectId) {
        await refreshRankings(formGrade, selectedSubjectId);
      }
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Gagal menyimpan data siswa.'
      );
    } finally {
      setFormSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      if (deleteTarget.type === 'student') {
        await deleteAdminStudent(token, deleteTarget.id);
        await refreshOverview();
        await refreshStudents(gradeLevel);
      } else {
        await deleteAdminSubject(token, deleteTarget.id);
        await refreshOverview();
      }
      setDeleteTarget(null);
    } catch (err) {
      setOverviewError(
        err instanceof Error ? err.message : 'Gagal menghapus data.'
      );
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    setImportResult(null);
    setImportFileName(file.name);
    try {
      const rows = await parseSpreadsheetFile(file);
      setParsedImportRows(rows);
    } catch (err) {
      setParsedImportRows([]);
      setImportError(
        err instanceof Error ? err.message : 'Gagal membaca file.'
      );
    }
  }

  async function handleCommitImport() {
    if (parsedImportRows.length === 0) return;
    setImporting(true);
    setImportError(null);
    try {
      const res = await importAdminRows(token, parsedImportRows);
      setImportResult(res);
      setParsedImportRows([]);
      await refreshOverview();
      if (activeSection === 'students') {
        await refreshStudents(gradeLevel);
      }
    } catch (err) {
      setImportError(
        err instanceof Error ? err.message : 'Gagal mengimpor data ke database.'
      );
    } finally {
      setImporting(false);
    }
  }

  async function handleAddSubject(e: React.FormEvent) {
    e.preventDefault();
    setSubjectError(null);
    setSubjectSaving(true);
    try {
      const res = await createAdminSubject(token, newSubCode, newSubName);
      setNewSubCode('');
      setNewSubName('');
      await refreshOverview(res.subject.id);
    } catch (err) {
      setSubjectError(
        err instanceof Error ? err.message : 'Gagal menambah mata pelajaran.'
      );
    } finally {
      setSubjectSaving(false);
    }
  }

  const totalAllStudents = overview
    ? overview.gradeCounts[7] + overview.gradeCounts[8] + overview.gradeCounts[9]
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones */}
      <header className="bg-white border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Portal Nilai SMP
          </span>

          <nav
            aria-label="Navigasi Admin"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setActiveSection('rankings')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'rankings'
                  ? 'border-blue-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Peringkat Mapel
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('students')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'students'
                  ? 'border-blue-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Data Siswa &amp; Nilai
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('import')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'import'
                  ? 'border-blue-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Impor CSV/Excel
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('subjects')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'subjects'
                  ? 'border-blue-700 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Mata Pelajaran
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {/* Mobile Tab Navigation */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {(
            [
              ['rankings', 'Peringkat'],
              ['students', 'Siswa & Nilai'],
              ['import', 'Impor Data'],
              ['subjects', 'Mapel'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveSection(key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === key
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Context Header & Summary Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-5 no-print">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Admin: {username} · Penyimpanan: Data Terpadu Server
            </p>
            <h1 className="text-2xl font-bold text-slate-900 mt-0.5">
              {activeSection === 'rankings' && 'Peringkat Nilai per Mata Pelajaran'}
              {activeSection === 'students' && 'Manajemen Data Siswa & Nilai'}
              {activeSection === 'import' && 'Impor Massal Siswa & Nilai (CSV / Excel)'}
              {activeSection === 'subjects' && 'Daftar Mata Pelajaran'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div>
              <span className="text-slate-500">Total Siswa: </span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {totalAllStudents}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Kelas 7: </span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {overview?.gradeCounts[7] ?? 0}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Kelas 8: </span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {overview?.gradeCounts[8] ?? 0}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Kelas 9: </span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {overview?.gradeCounts[9] ?? 0}
              </span>
            </div>
          </div>
        </div>

        {overviewError && (
          <div className="p-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl">
            {overviewError}
          </div>
        )}

        {/* SECTION 1: PERINGKAT MAPEL */}
        {activeSection === 'rankings' && (
          <section className="space-y-5">
            {/* Controls Bar */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print">
              <div className="flex flex-wrap items-center gap-3">
                {/* Grade Level Filter */}
                <div
                  role="group"
                  aria-label="Filter Jenjang Kelas"
                  className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
                >
                  {([7, 8, 9] as GradeLevel[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGradeLevel(g)}
                      className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        gradeLevel === g
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Kelas {g}
                    </button>
                  ))}
                </div>

                {/* Subject Filter */}
                <select
                  aria-label="Pilih Mata Pelajaran"
                  value={selectedSubjectId}
                  onChange={(e) => setSelectedSubjectId(e.target.value)}
                  className="px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {(overview?.subjects ?? []).map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name} ({sub.code})
                    </option>
                  ))}
                </select>

                {/* Rombel Sub-filter */}
                {availableRombels.length > 1 && (
                  <select
                    aria-label="Filter Rombel"
                    value={rombelFilter}
                    onChange={(e) => setRombelFilter(e.target.value)}
                    className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="ALL">Semua Rombel Kelas {gradeLevel}</option>
                    {availableRombels.map((rb) => (
                      <option key={rb} value={rb}>
                        Rombel {rb}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:w-56">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={rankingSearch}
                    onChange={(e) => setRankingSearch(e.target.value)}
                    placeholder="Cari nama atau NISN..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <button
                  type="button"
                  disabled={!rankingsData || filteredRankings.length === 0}
                  onClick={() => {
                    if (!rankingsData) return;
                    exportRankingsCsv(
                      rankingsData.gradeLevel,
                      rankingsData.subject.name,
                      filteredRankings
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Ekspor CSV</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak</span>
                </button>
              </div>
            </div>

            {/* Subject Quick Picker Strip */}
            {overview && overview.subjects.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-print">
                {overview.subjects.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedSubjectId(sub.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedSubjectId === sub.id
                        ? 'bg-blue-700 border-blue-700 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {sub.name}
                  </button>
                ))}
              </div>
            )}

            {/* Rankings Table */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    {rankingsData
                      ? `${rankingsData.subject.name} — Angkatan Kelas ${rankingsData.gradeLevel}`
                      : `Peringkat Angkatan Kelas ${gradeLevel}`}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Peringkat kompetisi standar dihitung dari seluruh siswa Kelas {gradeLevel} pada mata pelajaran ini.
                  </p>
                </div>
                {rankingsData && (
                  <div className="text-xs font-mono text-slate-600 tabular-nums">
                    {filteredRankings.length} dari {rankingsData.totalStudents} siswa
                  </div>
                )}
              </div>

              {rankingsLoading ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Memuat daftar peringkat...
                </div>
              ) : filteredRankings.length === 0 ? (
                <div className="p-10 text-center space-y-3">
                  <p className="text-sm text-slate-600">
                    Belum ada data nilai untuk Jenjang Kelas {gradeLevel} pada mata pelajaran ini.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveSection('students')}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Kelola Siswa &amp; Nilai</span>
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-5 w-24">Peringkat</th>
                        <th className="py-3 px-5">NISN</th>
                        <th className="py-3 px-5">Nama Siswa</th>
                        <th className="py-3 px-5">Kelas/Rombel</th>
                        <th className="py-3 px-5 text-right">Nilai</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {filteredRankings.map((row) => (
                        <tr
                          key={row.studentId}
                          className="hover:bg-slate-50/70 transition-colors"
                        >
                          <td className="py-3 px-5 font-mono font-semibold text-slate-900 tabular-nums">
                            #{row.rank}
                          </td>
                          <td className="py-3 px-5 font-mono text-slate-600 tabular-nums">
                            {row.nisn}
                          </td>
                          <td className="py-3 px-5 font-medium text-slate-900">
                            {row.fullName}
                          </td>
                          <td className="py-3 px-5 text-slate-700">
                            {row.classRoom}
                          </td>
                          <td className="py-3 px-5 text-right font-mono font-bold text-slate-900 tabular-nums">
                            {row.score}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 2: MANAJEMEN DATA SISWA & NILAI */}
        {activeSection === 'students' && (
          <section className="space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="group"
                  aria-label="Filter Jenjang Kelas"
                  className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
                >
                  {([7, 8, 9] as GradeLevel[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGradeLevel(g)}
                      className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        gradeLevel === g
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Kelas {g}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Cari nama, NISN, atau rombel..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={filteredStudents.length === 0}
                  onClick={() =>
                    exportStudentsCsv(
                      gradeLevel,
                      overview?.subjects ?? [],
                      filteredStudents
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Ekspor CSV</span>
                </button>

                <button
                  type="button"
                  onClick={openAddStudentModal}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Siswa &amp; Nilai</span>
                </button>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              {studentsLoading ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Memuat data siswa Kelas {gradeLevel}...
                </div>
              ) : filteredStudents.length === 0 ? (
                <div className="p-10 text-center space-y-3">
                  <Users className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-sm text-slate-600">
                    Belum ada siswa pada filter Kelas {gradeLevel}.
                  </p>
                  <button
                    type="button"
                    onClick={openAddStudentModal}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Siswa Pertama</span>
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4">NISN</th>
                        <th className="py-3 px-4">Nama Siswa</th>
                        <th className="py-3 px-4">Kelas</th>
                        {(overview?.subjects ?? []).map((sub) => (
                          <th key={sub.id} className="py-3 px-3 text-right whitespace-nowrap">
                            {sub.code}
                          </th>
                        ))}
                        <th className="py-3 px-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {filteredStudents.map((st) => (
                        <tr
                          key={st.id}
                          className="hover:bg-slate-50/70 transition-colors"
                        >
                          <td className="py-3 px-4 font-mono text-slate-600 tabular-nums whitespace-nowrap">
                            {st.nisn}
                          </td>
                          <td className="py-3 px-4 font-medium text-slate-900 whitespace-nowrap">
                            {st.fullName}
                          </td>
                          <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                            {st.classRoom}
                          </td>
                          {(overview?.subjects ?? []).map((sub) => (
                            <td
                              key={sub.id}
                              className="py-3 px-3 text-right font-mono tabular-nums text-slate-800"
                            >
                              {st.scores[sub.id] !== undefined ? st.scores[sub.id] : '—'}
                            </td>
                          ))}
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => openEditStudentModal(st)}
                                title="Edit siswa & nilai"
                                className="p-1.5 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setDeleteTarget({
                                    type: 'student',
                                    id: st.id,
                                    label: `${st.fullName} (${st.nisn})`,
                                  })
                                }
                                title="Hapus siswa"
                                className="p-1.5 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 3: IMPOR CSV / EXCEL */}
        {activeSection === 'import' && (
          <section className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Unggah File Nilai (.xlsx atau .csv)
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Kolom wajib: <span className="font-mono text-slate-800">NISN</span>,{' '}
                    <span className="font-mono text-slate-800">Nama Siswa</span>,{' '}
                    <span className="font-mono text-slate-800">Kelas</span> (misal VII - Ibnu, VIII - Ubay, IX - Zubair), dan{' '}
                    <span className="font-mono text-slate-800">Nama Ibu Kandung</span> (untuk siswa baru). Kolom nilai mata pelajaran dapat ditambahkan di sebelah kanan.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => downloadImportTemplateCsv(overview?.subjects ?? [])}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh Template CSV</span>
                </button>
              </div>

              <label className="block border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-8 text-center cursor-pointer transition-colors bg-slate-50/50">
                <input
                  type="file"
                  accept=".xlsx,.csv"
                  onChange={handleFileSelect}
                  className="sr-only"
                />
                <FileSpreadsheet className="w-9 h-9 text-slate-400 mx-auto mb-3" />
                <div className="text-sm font-semibold text-slate-900">
                  {importFileName
                    ? `File dipilih: ${importFileName}`
                    : 'Klik untuk memilih file Excel (.xlsx) atau CSV (.csv)'}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Mendukung pemisah koma (,) maupun titik koma (;) dari Microsoft Excel.
                </p>
              </label>

              {importError && (
                <div className="p-3.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                  {importError}
                </div>
              )}

              {importResult && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2 text-sm text-emerald-900">
                  <div className="font-semibold">Impor Data Selesai</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      Siswa Baru:{' '}
                      <strong className="font-mono">{importResult.importedStudents}</strong>
                    </div>
                    <div>
                      Siswa Diperbarui:{' '}
                      <strong className="font-mono">{importResult.updatedStudents}</strong>
                    </div>
                    <div>
                      Nilai Tersimpan:{' '}
                      <strong className="font-mono">{importResult.importedGrades}</strong>
                    </div>
                    <div>
                      Mapel Baru:{' '}
                      <strong className="font-mono">
                        {importResult.createdSubjects.length}
                      </strong>
                    </div>
                  </div>
                  {importResult.errors.length > 0 && (
                    <div className="pt-2 border-t border-emerald-200 text-xs text-red-700 space-y-1">
                      <div className="font-semibold">
                        {importResult.errors.length} baris dilewati karena tidak valid:
                      </div>
                      {importResult.errors.slice(0, 10).map((e, idx) => (
                        <div key={idx}>
                          Baris {e.row} ({e.nisn || '-'}): {e.message}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {parsedImportRows.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-sm font-medium text-slate-700">
                      Pratinjau Data:{' '}
                      <span className="font-mono font-bold text-slate-900">
                        {parsedImportRows.length}
                      </span>{' '}
                      baris siap diimpor
                    </div>
                    <button
                      type="button"
                      disabled={importing}
                      onClick={handleCommitImport}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      <span>
                        {importing ? 'Menyimpan ke Database...' : 'Proses & Simpan Data'}
                      </span>
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <th className="py-2.5 px-3">NISN</th>
                          <th className="py-2.5 px-3">Nama Siswa</th>
                          <th className="py-2.5 px-3">Kelas</th>
                          <th className="py-2.5 px-3">Ibu Kandung</th>
                          <th className="py-2.5 px-3">Nilai Mapel Terbaca</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {parsedImportRows.slice(0, 15).map((r, i) => (
                          <tr key={i}>
                            <td className="py-2 px-3 font-mono text-slate-700">
                              {r.nisn}
                            </td>
                            <td className="py-2 px-3 font-medium text-slate-900">
                              {r.fullName}
                            </td>
                            <td className="py-2 px-3">{r.classRoom}</td>
                            <td className="py-2 px-3 text-slate-500">
                              {r.motherName ? 'Tersedia (akan di-hash)' : 'Kosong'}
                            </td>
                            <td className="py-2 px-3 font-mono text-slate-700">
                              {Object.entries(r.scores)
                                .map(([k, v]) => `${k}: ${v}`)
                                .join(' · ') || '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {parsedImportRows.length > 15 && (
                      <div className="px-3 py-2 text-xs text-slate-500 bg-slate-50 border-t border-slate-200">
                        Menampilkan 15 baris pertama dari total {parsedImportRows.length} baris.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 4: MATA PELAJARAN */}
        {activeSection === 'subjects' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">
                  Daftar Mata Pelajaran Aktif
                </h2>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {overview?.subjects.length ?? 0} Mapel
                </span>
              </div>

              {(overview?.subjects.length ?? 0) === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Belum ada mata pelajaran terdaftar.
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {(overview?.subjects ?? []).map((sub) => (
                    <div
                      key={sub.id}
                      className="px-5 py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <BookOpen className="w-4 h-4 text-slate-400 shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {sub.name}
                          </div>
                          <div className="text-xs font-mono text-slate-500">
                            Kode: {sub.code}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteTarget({
                            type: 'subject',
                            id: sub.id,
                            label: `${sub.name} (${sub.code})`,
                          })
                        }
                        className="p-1.5 text-slate-400 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                        title="Hapus mata pelajaran"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Tambah Mata Pelajaran Baru
              </h3>
              {subjectError && (
                <div className="mb-4 p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">
                  {subjectError}
                </div>
              )}
              <form onSubmit={handleAddSubject} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-700">
                    Kode Mapel
                  </label>
                  <input
                    type="text"
                    required
                    value={newSubCode}
                    onChange={(e) => setNewSubCode(e.target.value)}
                    placeholder="Contoh: PPKN"
                    className="w-full px-3.5 py-2 text-sm font-mono uppercase bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-700">
                    Nama Mata Pelajaran
                  </label>
                  <input
                    type="text"
                    required
                    value={newSubName}
                    onChange={(e) => setNewSubName(e.target.value)}
                    placeholder="Contoh: Pendidikan Pancasila"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  disabled={subjectSaving}
                  className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  {subjectSaving ? 'Menyimpan...' : 'Tambah Mata Pelajaran'}
                </button>
              </form>
            </div>
          </section>
        )}
      </main>

      {/* Modal Tambah / Edit Siswa */}
      {studentModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-white border border-slate-200 rounded-xl shadow-lg w-full max-w-2xl overflow-hidden my-8">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                {editingStudent ? 'Edit Data Siswa & Nilai' : 'Tambah Siswa & Nilai Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setStudentModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              {formError && (
                <div className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-700">
                    NISN
                  </label>
                  <input
                    type="text"
                    required
                    value={formNisn}
                    onChange={(e) => setFormNisn(e.target.value)}
                    placeholder="0091001001"
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-700">
                    Nama Lengkap Siswa
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Nama lengkap siswa"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-700">
                    Jenjang Kelas
                  </label>
                  <select
                    value={formGrade}
                    onChange={(e) => {
                      const nextGrade = Number(e.target.value) as GradeLevel;
                      setFormGrade(nextGrade);
                      setFormClassRoom(CLASS_ROOMS_BY_GRADE[nextGrade][0]);
                    }}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value={7}>Kelas 7</option>
                    <option value={8}>Kelas 8</option>
                    <option value={9}>Kelas 9</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-700">
                    Kelas / Rombel
                  </label>
                  <select
                    required
                    value={formClassRoom}
                    onChange={(e) => setFormClassRoom(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {Array.from(
                      new Set([
                        ...CLASS_ROOMS_BY_GRADE[formGrade],
                        ...(formClassRoom ? [formClassRoom] : []),
                      ])
                    ).map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700">
                  Nama Ibu Kandung{' '}
                  {editingStudent ? '(kosongkan jika tidak ingin mengubah)' : '(wajib untuk login siswa)'}
                </label>
                <input
                  type="text"
                  required={!editingStudent}
                  value={formMotherName}
                  onChange={(e) => setFormMotherName(e.target.value)}
                  placeholder="Contoh: Siti Aminah"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="border-t border-slate-200 pt-4 space-y-3">
                <div className="text-sm font-semibold text-slate-900">
                  Nilai Mata Pelajaran (0–100)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(overview?.subjects ?? []).map((sub) => (
                    <div
                      key={sub.id}
                      className="flex items-center justify-between gap-3 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                    >
                      <label className="text-xs font-medium text-slate-700 truncate">
                        {sub.name}
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        step="0.01"
                        value={formScores[sub.id] ?? ''}
                        onChange={(e) =>
                          setFormScores((prev) => ({
                            ...prev,
                            [sub.id]: e.target.value,
                          }))
                        }
                        placeholder="—"
                        className="w-20 px-2 py-1 text-right text-sm font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setStudentModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={formSaving}
                  className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg cursor-pointer"
                >
                  {formSaving ? 'Menyimpan...' : 'Simpan Data'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-xl shadow-lg w-full max-w-md p-6 space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">
              Konfirmasi Hapus
            </h3>
            <p className="text-sm text-slate-600">
              Apakah Anda yakin ingin menghapus{' '}
              <strong className="text-slate-900">{deleteTarget.label}</strong>? Seluruh nilai yang terkait juga akan dihapus.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-60 rounded-lg cursor-pointer"
              >
                {deleting ? 'Menghapus...' : 'Ya, Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
