import React, { useEffect, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Code2,
  Globe,
  LogOut,
  Printer,
  RefreshCw,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import { fetchStudentDashboard } from '../lib/api';
import type { StudentDashboardResponse } from '../types';

interface StudentDashboardProps {
  token: string;
  initialData?: StudentDashboardResponse;
  onLogout: () => void;
}

function getSubjectIcon(code: string, name: string) {
  const key = `${code} ${name}`.toLowerCase();
  if (key.includes('web') || key.includes('wp')) {
    return Globe;
  }
  if (key.includes('informatika') || key.includes('inf') || key.includes('komputer')) {
    return Code2;
  }
  return BookOpen;
}

function getScorePredicate(score: number): { label: string; barClass: string } {
  if (score >= 90) {
    return { label: 'Sangat Baik', barClass: 'bg-emerald-600' };
  }
  if (score >= 80) {
    return { label: 'Baik', barClass: 'bg-blue-700' };
  }
  if (score >= 70) {
    return { label: 'Cukup', barClass: 'bg-amber-600' };
  }
  return { label: 'Perlu Penguatan', barClass: 'bg-slate-600' };
}

export function StudentDashboard({
  token,
  initialData,
  onLogout,
}: StudentDashboardProps) {
  const [data, setData] = useState<StudentDashboardResponse | null>(
    initialData ?? null
  );
  const [loading, setLoading] = useState(!initialData);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetchStudentDashboard(token);
      setData(res);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Gagal memuat data nilai Anda.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!initialData) {
      loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, initialData]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        {/* Top Bar Contract: 3 zones */}
        <header className="bg-white border-b border-slate-200 no-print">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
            <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
              Portal Nilai SMP
            </span>

            <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600">
              <a
                href="#profil"
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                Identitas Siswa
              </a>
              <a
                href="#nilai"
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                Hasil Ujian
              </a>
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
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
          {loading ? (
            <div className="space-y-6">
              <div className="h-48 bg-slate-200/70 rounded-2xl animate-pulse" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-56 bg-white border border-slate-200 rounded-2xl animate-pulse" />
                <div className="h-56 bg-white border border-slate-200 rounded-2xl animate-pulse" />
              </div>
            </div>
          ) : errorMsg ? (
            <div className="bg-white border border-red-200 rounded-2xl p-8 text-center space-y-4">
              <p className="text-sm text-red-700">{errorMsg}</p>
              <button
                type="button"
                onClick={loadData}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Muat Ulang</span>
              </button>
            </div>
          ) : data ? (
            <>
              {/* Hero Academic Identity Card */}
              <motion.section
                id="profil"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden bg-slate-900 text-white rounded-2xl p-6 sm:p-8 print:bg-white print:text-slate-900 print:border print:border-slate-300"
              >
                {/* Architectural geometric lines */}
                <svg
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-full w-72 text-white/5 pointer-events-none no-print"
                  viewBox="0 0 280 220"
                  fill="none"
                >
                  <circle cx="230" cy="40" r="110" stroke="currentColor" strokeWidth="1" />
                  <circle cx="230" cy="40" r="165" stroke="currentColor" strokeWidth="1" />
                  <line x1="60" y1="0" x2="280" y2="220" stroke="currentColor" strokeWidth="1" />
                </svg>

                <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5 pb-6 border-b border-white/15 print:border-slate-200">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium tracking-wide text-blue-300 print:text-blue-700">
                      Transkrip Hasil Ujian Resmi
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white print:text-slate-900 text-balance">
                      {data.student.fullName}
                    </h1>
                  </div>

                  <div className="shrink-0 no-print">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Cetak Transkrip</span>
                    </button>
                  </div>
                </div>

                <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6">
                  <div>
                    <div className="text-xs text-slate-400 print:text-slate-500">
                      Nomor Induk Siswa Nasional
                    </div>
                    <div className="text-lg font-mono font-semibold text-white print:text-slate-900 tabular-nums mt-1">
                      {data.student.nisn}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 print:text-slate-500">
                      Kelas / Rombel
                    </div>
                    <div className="text-lg font-semibold text-white print:text-slate-900 mt-1">
                      {data.student.classRoom}{' '}
                      <span className="text-sm font-normal text-slate-400 print:text-slate-500">
                        · Jenjang Kelas {data.student.gradeLevel}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 print:text-slate-500">
                      Mata Pelajaran Dinilai
                    </div>
                    <div className="text-lg font-mono font-semibold text-white print:text-slate-900 tabular-nums mt-1">
                      {data.grades.length} Mata Pelajaran
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* Subject Achievement Cards */}
              <section id="nilai" className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                      Nilai &amp; Peringkat per Mata Pelajaran
                    </h2>
                    <p className="text-sm text-slate-600 mt-0.5">
                      Peringkat dihitung terpisah untuk masing-masing mata pelajaran di seluruh rombel Kelas {data.student.gradeLevel}.
                    </p>
                  </div>
                </div>

                {data.grades.length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
                    <BookOpen className="w-8 h-8 text-slate-300 mx-auto" />
                    <p className="text-sm font-medium text-slate-700">
                      Belum ada nilai ujian yang dipublikasikan untuk akun Anda.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data.grades.map((item, idx) => {
                      const SubjectIcon = getSubjectIcon(
                        item.subjectCode,
                        item.subjectName
                      );
                      const predicate = getScorePredicate(item.score);
                      const ratio = Math.max(0, Math.min(1, item.score / 100));

                      return (
                        <motion.article
                          key={item.subjectId}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.22,
                            delay: Math.min(idx * 0.05, 0.25),
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-slate-300 transition-colors"
                        >
                          {/* Header */}
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1">
                              <div className="text-xs font-mono font-medium text-slate-500">
                                {item.subjectCode}
                              </div>
                              <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                                {item.subjectName}
                              </h3>
                            </div>
                            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                              <SubjectIcon className="w-5 h-5" />
                            </div>
                          </div>

                          {/* Score & Scale */}
                          <div className="space-y-3">
                            <div className="flex items-baseline justify-between gap-4">
                              <div className="flex items-baseline gap-1.5">
                                <span className="text-4xl sm:text-5xl font-mono font-bold text-slate-900 tabular-nums tracking-tight">
                                  {item.score}
                                </span>
                                <span className="text-sm font-mono text-slate-400">
                                  / 100
                                </span>
                              </div>
                              <span className="text-xs font-semibold text-slate-700">
                                {predicate.label}
                              </span>
                            </div>

                            <div
                              className="h-2 w-full bg-slate-100 rounded-full overflow-hidden"
                              aria-label={`Skor ${item.score} dari 100`}
                            >
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: ratio }}
                                transition={{
                                  duration: 0.45,
                                  delay: 0.1 + Math.min(idx * 0.05, 0.2),
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                style={{ transformOrigin: 'left center' }}
                                className={`h-full w-full rounded-full ${predicate.barClass}`}
                              />
                            </div>
                          </div>

                          {/* Cohort Rank Footer */}
                          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-sm">
                            <div className="flex items-center gap-2.5 text-slate-800 font-medium tabular-nums">
                              {item.rank === 1 ? (
                                <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                              ) : item.rank <= 3 ? (
                                <Award className="w-4 h-4 text-slate-600 shrink-0" />
                              ) : (
                                <BarChart3 className="w-4 h-4 text-slate-400 shrink-0" />
                              )}
                              <span>
                                Peringkat {item.rank} dari {item.totalInGrade} siswa Kelas{' '}
                                {data.student.gradeLevel}
                              </span>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Privacy Assurance Footer */}
              <div className="flex items-start gap-3 px-5 py-4 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-600 no-print">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  Privasi terjaga: Sesi ini hanya memuat data milik{' '}
                  <strong className="font-semibold text-slate-800">
                    {data.student.fullName}
                  </strong>
                  . Nilai dan identitas siswa lain tidak pernah dikirim ke perangkat Anda.
                </span>
              </div>
            </>
          ) : null}
        </main>
      </div>
    </MotionConfig>
  );
}
