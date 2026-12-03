import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import {
  fetchAdminStatus,
  loginAdmin,
  loginStudent,
  setupInitialAdmin,
} from '../lib/api';
import type { AuthSession } from '../types';

interface LoginViewProps {
  onLoginSuccess: (session: AuthSession) => void;
}

export function LoginView({ onLoginSuccess }: LoginViewProps) {
  const [roleTab, setRoleTab] = useState<'student' | 'admin'>('student');

  // Student form
  const [nisn, setNisn] = useState('');
  const [motherName, setMotherName] = useState('');
  const [showMotherName, setShowMotherName] = useState(false);

  // Admin form
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminConfirmPass, setAdminConfirmPass] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);

  // Server status
  const [needsAdminSetup, setNeedsAdminSetup] = useState(false);
  const [statusLoading, setStatusLoading] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [apiStatusError, setApiStatusError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchAdminStatus()
      .then((res) => {
        if (!active) return;
        setNeedsAdminSetup(res.needsSetup);
        setApiStatusError(null);
      })
      .catch((err) => {
        if (!active) return;
        setApiStatusError(
          err instanceof Error
            ? `Gagal terhubung ke server API: ${err.message}`
            : 'Gagal terhubung ke server API.'
        );
      })
      .finally(() => {
        if (active) setStatusLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const normalizedPreview = motherName.trim().toLowerCase().replace(/\s+/g, '');

  async function handleStudentSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await loginStudent(nisn, motherName);
      onLoginSuccess({
        role: 'student',
        token: res.token,
        student: res.student,
        dashboard: res.dashboard,
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal masuk sebagai siswa.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAdminSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (needsAdminSetup) {
      if (adminPass !== adminConfirmPass) {
        setErrorMsg('Konfirmasi password tidak cocok.');
        return;
      }
      setSubmitting(true);
      try {
        const res = await setupInitialAdmin(adminUser, adminPass);
        setNeedsAdminSetup(false);
        onLoginSuccess({ role: 'admin', token: res.token, username: res.admin.username });
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Gagal mengaktifkan akun admin.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmitting(true);
    try {
      const res = await loginAdmin(adminUser, adminPass);
      onLoginSuccess({ role: 'admin', token: res.token, username: res.admin.username });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal masuk sebagai admin.');
    } finally {
      setSubmitting(false);
    }
  }

  function switchTab(next: 'student' | 'admin') {
    setRoleTab(next);
    setErrorMsg(null);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Portal Nilai SMP
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#panduan"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Panduan Masuk
            </a>
            <a
              href="#privasi"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Privasi Data
            </a>
            <a
              href="#ketentuan"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Aturan Peringkat
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => switchTab(roleTab === 'student' ? 'admin' : 'student')}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {roleTab === 'student' ? 'Akses Admin' : 'Akses Siswa'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Editorial Introduction */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-medium text-blue-700">
                  Kelas 7 · Kelas 8 · Kelas 9
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 leading-[1.15] text-balance max-w-2xl">
                  Pengumuman Hasil Ujian Siswa Berbasis Privasi
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                  Portal resmi pemeriksaan nilai ujian akhir per mata pelajaran. Setiap siswa hanya dapat mengakses nilai miliknya sendiri beserta posisi peringkat pada jenjang angkatannya.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                  <div className="text-xs font-mono font-medium text-slate-500">01. Identitas</div>
                  <div className="text-sm font-semibold text-slate-900">Gunakan NISN</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Masukkan Nomor Induk Siswa Nasional yang terdaftar di sekolah.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-mono font-medium text-slate-500">02. Verifikasi</div>
                  <div className="text-sm font-semibold text-slate-900">Nama Ibu Kandung</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Sistem otomatis menormalisasi huruf kecil dan menghapus spasi.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-mono font-medium text-slate-500">03. Transkrip</div>
                  <div className="text-sm font-semibold text-slate-900">Peringkat per Mapel</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Peringkat dihitung terpisah per mata pelajaran dalam 1 angkatan.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Login Card */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8">
                {/* Role Switcher */}
                <div
                  role="tablist"
                  aria-label="Pilih Peran Masuk"
                  className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg mb-6"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={roleTab === 'student'}
                    onClick={() => switchTab('student')}
                    className={`py-2 px-3 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      roleTab === 'student'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Masuk Siswa
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={roleTab === 'admin'}
                    onClick={() => switchTab('admin')}
                    className={`py-2 px-3 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      roleTab === 'admin'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Masuk Admin
                  </button>
                </div>

                {(errorMsg || apiStatusError) && (
                  <div
                    role="alert"
                    className="mb-5 px-3.5 py-2.5 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
                  >
                    {errorMsg || apiStatusError}
                  </div>
                )}

                {roleTab === 'student' ? (
                  <form onSubmit={handleStudentSubmit} className="space-y-4">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        Cek Nilai Ujian Siswa
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Data nilai bersifat rahasia dan hanya ditampilkan untuk pemilik NISN.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="student-nisn"
                        className="block text-sm font-medium text-slate-700"
                      >
                        NISN Siswa
                      </label>
                      <input
                        id="student-nisn"
                        type="text"
                        inputMode="numeric"
                        autoComplete="username"
                        required
                        value={nisn}
                        onChange={(e) => setNisn(e.target.value)}
                        placeholder="Masukkan NISN (contoh: 0091001001)"
                        className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="student-mother"
                        className="block text-sm font-medium text-slate-700"
                      >
                        Nama Ibu Kandung
                      </label>
                      <div className="relative">
                        <input
                          id="student-mother"
                          type={showMotherName ? 'text' : 'password'}
                          autoComplete="current-password"
                          required
                          value={motherName}
                          onChange={(e) => setMotherName(e.target.value)}
                          placeholder="Contoh: Siti Aminah"
                          className="w-full px-3.5 py-2.5 pr-10 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                        />
                        <button
                          type="button"
                          onClick={() => setShowMotherName((prev) => !prev)}
                          aria-label={
                            showMotherName ? 'Sembunyikan nama ibu' : 'Tampilkan nama ibu'
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                          {showMotherName ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-slate-500">
                        Otomatis divalidasi huruf kecil tanpa spasi
                        {normalizedPreview ? (
                          <>
                            {' '}
                            (<span className="font-mono text-slate-700">{normalizedPreview}</span>)
                          </>
                        ) : (
                          '.'
                        )}
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2.5 px-4 bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      {submitting ? 'Memverifikasi...' : 'Masuk & Lihat Nilai'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleAdminSubmit} className="space-y-4">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        {needsAdminSetup
                          ? 'Aktivasi Akun Admin Pertama Kali'
                          : 'Masuk Pengelola (Admin)'}
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        {needsAdminSetup
                          ? 'Tetapkan username dan password admin untuk mengamankan akses pengelolaan nilai.'
                          : 'Kelola data siswa, nilai mata pelajaran, impor CSV/Excel, dan peringkat.'}
                      </p>
                    </div>

                    {statusLoading ? (
                      <div className="py-8 text-center text-sm text-slate-500">
                        Memeriksa konfigurasi admin...
                      </div>
                    ) : (
                      <>
                        <div className="space-y-1.5">
                          <label
                            htmlFor="admin-username"
                            className="block text-sm font-medium text-slate-700"
                          >
                            Username Admin
                          </label>
                          <input
                            id="admin-username"
                            type="text"
                            autoComplete="username"
                            required
                            value={adminUser}
                            onChange={(e) => setAdminUser(e.target.value)}
                            placeholder="Masukkan username admin"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="admin-password"
                            className="block text-sm font-medium text-slate-700"
                          >
                            Password Admin
                          </label>
                          <div className="relative">
                            <input
                              id="admin-password"
                              type={showAdminPass ? 'text' : 'password'}
                              autoComplete={needsAdminSetup ? 'new-password' : 'current-password'}
                              required
                              value={adminPass}
                              onChange={(e) => setAdminPass(e.target.value)}
                              placeholder="Masukkan password"
                              className="w-full px-3.5 py-2.5 pr-10 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                            />
                            <button
                              type="button"
                              onClick={() => setShowAdminPass((prev) => !prev)}
                              aria-label={
                                showAdminPass ? 'Sembunyikan password' : 'Tampilkan password'
                              }
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                            >
                              {showAdminPass ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        {needsAdminSetup && (
                          <div className="space-y-1.5">
                            <label
                              htmlFor="admin-confirm-password"
                              className="block text-sm font-medium text-slate-700"
                            >
                              Konfirmasi Password
                            </label>
                            <input
                              id="admin-confirm-password"
                              type={showAdminPass ? 'text' : 'password'}
                              autoComplete="new-password"
                              required
                              value={adminConfirmPass}
                              onChange={(e) => setAdminConfirmPass(e.target.value)}
                              placeholder="Ulangi password admin"
                              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                            />
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                        >
                          {submitting
                            ? 'Memproses...'
                            : needsAdminSetup
                              ? 'Aktifkan & Masuk Admin'
                              : 'Masuk Dashboard Admin'}
                        </button>
                      </>
                    )}
                  </form>
                )}

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                  <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Koneksi terenkripsi · Sesi terisolasi per pengguna</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Below-the-fold Documentation / Policy Section */}
        <section className="border-t border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div id="panduan" className="space-y-2">
              <h3 className="text-base font-semibold text-slate-900">
                Panduan Masuk Siswa
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Gunakan NISN resmi tanpa spasi sebagai username, dan nama lengkap ibu kandung sebagai password. Penulisan huruf kapital maupun spasi akan dinormalisasi otomatis oleh server.
              </p>
            </div>

            <div id="privasi" className="space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <h3 className="text-base font-semibold text-slate-900">
                  Perlindungan Privasi Data
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Seluruh data diverifikasi dan diisolasi ketat di server per sesi pengguna. Endpoint siswa hanya mengembalikan profil dan nilai milik akun yang terverifikasi, tanpa pernah mengirim daftar siswa lain ke perangkat Anda.
              </p>
            </div>

            <div id="ketentuan" className="space-y-2">
              <h3 className="text-base font-semibold text-slate-900">
                Aturan Peringkat Angkatan
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Peringkat dihitung terpisah untuk setiap mata pelajaran dalam satu jenjang angkatan (misal seluruh rombel Kelas 7). Nilai yang sama memperoleh peringkat kompetisi yang sama.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>Sistem Informasi Pengumuman Nilai Ujian SMP</span>
          <span>Kelas 7 · Kelas 8 · Kelas 9</span>
        </div>
      </footer>
    </div>
  );
}
