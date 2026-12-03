import express, { type NextFunction, type Request, type Response } from 'express';
import { signSessionToken, verifySessionToken, type SessionPayload } from './crypto.ts';
import {
  authenticateAdmin,
  authenticateStudent,
  bulkImportRows,
  claimInitialAdmin,
  createSubject,
  deleteStudentById,
  deleteSubjectById,
  getAdminAuthStatus,
  getAdminOverview,
  getAdminStudents,
  getAdminSubjectRankings,
  getStorageMode,
  getStudentDashboard,
  upsertStudentWithScores,
  type GradeLevel,
  type ImportRowInput,
} from './store.ts';

interface AuthenticatedRequest extends Request {
  auth?: SessionPayload;
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || typeof header !== 'string') return null;
  if (!header.startsWith('Bearer ')) return null;
  return header.slice(7).trim() || null;
}

function requireRole(role: 'student' | 'admin') {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const token = extractBearerToken(req);
    if (!token) {
      res.status(401).json({ error: 'Sesi tidak ditemukan. Silakan masuk terlebih dahulu.' });
      return;
    }
    const payload = verifySessionToken(token);
    if (!payload || payload.role !== role) {
      res.status(401).json({ error: 'Sesi tidak valid atau telah kedaluwarsa.' });
      return;
    }
    req.auth = payload;
    next();
  };
}

function parseGradeLevel(value: unknown): GradeLevel | null {
  const num = Number(value);
  if (num === 7 || num === 8 || num === 9) return num;
  return null;
}

export function createApiApp() {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  // Normalisasi path untuk Vercel Serverless (/api/index.js) maupun rewrite query __route
  app.use((req, _res, next) => {
    const rawUrl = req.url || '/';
    const parsed = new URL(rawUrl, 'http://localhost');
    const routeParam = parsed.searchParams.get('__route');
    if (routeParam !== null) {
      parsed.searchParams.delete('__route');
      const qs = parsed.searchParams.toString();
      req.url = `/api/${routeParam.replace(/^\/+/, '')}${qs ? `?${qs}` : ''}`;
    } else if (
      parsed.pathname === '/api' ||
      parsed.pathname === '/api/index' ||
      parsed.pathname === '/api/index.js'
    ) {
      const headerPath =
        (typeof req.headers['x-vercel-original-path'] === 'string' &&
          req.headers['x-vercel-original-path']) ||
        (typeof req.headers['x-forwarded-uri'] === 'string' &&
          req.headers['x-forwarded-uri']) ||
        (typeof req.headers['x-matched-path'] === 'string' &&
          req.headers['x-matched-path']) ||
        '';
      if (headerPath.startsWith('/api/') && !headerPath.startsWith('/api/index')) {
        const cleanPath = headerPath.split('?')[0];
        const qs = parsed.searchParams.toString();
        req.url = `${cleanPath}${qs ? `?${qs}` : ''}`;
      }
    } else if (
      parsed.pathname === '/health' ||
      parsed.pathname.startsWith('/auth/') ||
      parsed.pathname.startsWith('/student/') ||
      parsed.pathname.startsWith('/admin/')
    ) {
      req.url = `/api${parsed.pathname}${parsed.search}`;
    }
    next();
  });

  // Health & mode status
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, storageMode: getStorageMode() });
  });

  // Admin auth status (apakah env admin sudah diset atau perlu aktivasi pertama kali)
  app.get('/api/auth/admin-status', async (_req, res) => {
    try {
      const status = await getAdminAuthStatus();
      res.json(status);
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Gagal memeriksa status admin.',
      });
    }
  });

  // One-time bootstrap claim jika ADMIN_USERNAME / ADMIN_PASSWORD belum diset di env
  app.post('/api/auth/admin-setup', async (req, res) => {
    try {
      const username = typeof req.body?.username === 'string' ? req.body.username : '';
      const password = typeof req.body?.password === 'string' ? req.body.password : '';
      const admin = await claimInitialAdmin(username, password);
      const token = signSessionToken({
        role: 'admin',
        sub: `admin:${admin.username}`,
        username: admin.username,
      });
      res.status(201).json({ token, admin });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal mengaktifkan akun admin.';
      const statusCode = msg.includes('sudah') ? 403 : 400;
      res.status(statusCode).json({ error: msg });
    }
  });

  // Login Siswa (NISN + Nama Ibu Kandung)
  app.post('/api/auth/student', async (req, res) => {
    try {
      const nisn = typeof req.body?.nisn === 'string' ? req.body.nisn : '';
      const motherName = typeof req.body?.motherName === 'string' ? req.body.motherName : '';
      if (!nisn.trim() || !motherName.trim()) {
        res.status(400).json({ error: 'NISN dan Nama Ibu Kandung wajib diisi.' });
        return;
      }

      const student = await authenticateStudent(nisn, motherName);
      if (!student) {
        res.status(401).json({
          error: 'NISN atau Nama Ibu Kandung tidak sesuai. Periksa kembali data Anda.',
        });
        return;
      }

      const token = signSessionToken({ role: 'student', sub: student.id });
      const dashboard = await getStudentDashboard(student.id);
      res.json({ token, student, dashboard });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Terjadi kesalahan saat masuk.',
      });
    }
  });

  // Login Admin
  app.post('/api/auth/admin', async (req, res) => {
    try {
      const username = typeof req.body?.username === 'string' ? req.body.username : '';
      const password = typeof req.body?.password === 'string' ? req.body.password : '';
      if (!username.trim() || !password) {
        res.status(400).json({ error: 'Username dan Password wajib diisi.' });
        return;
      }

      const admin = await authenticateAdmin(username, password);
      if (!admin) {
        res.status(401).json({ error: 'Username atau Password Admin tidak valid.' });
        return;
      }

      const token = signSessionToken({
        role: 'admin',
        sub: `admin:${admin.username}`,
        username: admin.username,
      });
      res.json({ token, admin });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Terjadi kesalahan saat login admin.',
      });
    }
  });

  // Dashboard Siswa (HANYA mengembalikan data milik siswa yang terautentikasi di token)
  app.get('/api/student/me', requireRole('student'), async (req: AuthenticatedRequest, res) => {
    try {
      const studentId = req.auth!.sub;
      const data = await getStudentDashboard(studentId);
      if (!data) {
        res.status(404).json({ error: 'Data siswa tidak ditemukan.' });
        return;
      }
      res.json(data);
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Gagal memuat nilai siswa.',
      });
    }
  });

  // Admin: Ringkasan mapel & jumlah siswa per jenjang
  app.get('/api/admin/overview', requireRole('admin'), async (_req, res) => {
    try {
      const overview = await getAdminOverview();
      res.json(overview);
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Gagal memuat ringkasan admin.',
      });
    }
  });

  // Admin: Tabel peringkat lengkap per jenjang & mata pelajaran
  app.get('/api/admin/rankings', requireRole('admin'), async (req, res) => {
    try {
      const gradeLevel = parseGradeLevel(req.query.gradeLevel);
      const subjectId = typeof req.query.subjectId === 'string' ? req.query.subjectId.trim() : '';
      if (!gradeLevel || !subjectId) {
        res.status(400).json({ error: 'Parameter jenjang kelas (7/8/9) dan mata pelajaran wajib valid.' });
        return;
      }
      const data = await getAdminSubjectRankings(gradeLevel, subjectId);
      res.json(data);
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Gagal memuat daftar peringkat.',
      });
    }
  });

  // Admin: Daftar siswa per jenjang beserta nilainya
  app.get('/api/admin/students', requireRole('admin'), async (req, res) => {
    try {
      const gradeLevel = parseGradeLevel(req.query.gradeLevel);
      if (!gradeLevel) {
        res.status(400).json({ error: 'Parameter jenjang kelas (7/8/9) wajib valid.' });
        return;
      }
      const students = await getAdminStudents(gradeLevel);
      res.json({ students });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Gagal memuat daftar siswa.',
      });
    }
  });

  // Admin: Tambah atau Edit siswa & nilai secara manual
  app.post('/api/admin/students', requireRole('admin'), async (req, res) => {
    try {
      const gradeLevel = parseGradeLevel(req.body?.gradeLevel);
      if (!gradeLevel) {
        res.status(400).json({ error: 'Jenjang kelas harus 7, 8, atau 9.' });
        return;
      }
      const student = await upsertStudentWithScores({
        id: typeof req.body?.id === 'string' ? req.body.id : undefined,
        nisn: typeof req.body?.nisn === 'string' ? req.body.nisn : '',
        fullName: typeof req.body?.fullName === 'string' ? req.body.fullName : '',
        gradeLevel,
        classRoom: typeof req.body?.classRoom === 'string' ? req.body.classRoom : '',
        motherName: typeof req.body?.motherName === 'string' ? req.body.motherName : undefined,
        scores: typeof req.body?.scores === 'object' && req.body.scores !== null ? req.body.scores : {},
      });
      res.json({ student });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Gagal menyimpan data siswa.',
      });
    }
  });

  // Admin: Hapus siswa
  app.delete('/api/admin/students/:id', requireRole('admin'), async (req, res) => {
    try {
      const id = String(req.params.id ?? '').trim();
      if (!id) {
        res.status(400).json({ error: 'ID siswa wajib diisi.' });
        return;
      }
      await deleteStudentById(id);
      res.json({ ok: true });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Gagal menghapus siswa.',
      });
    }
  });

  // Admin: Tambah mata pelajaran baru
  app.post('/api/admin/subjects', requireRole('admin'), async (req, res) => {
    try {
      const code = typeof req.body?.code === 'string' ? req.body.code : '';
      const name = typeof req.body?.name === 'string' ? req.body.name : '';
      const subject = await createSubject(code, name);
      res.status(201).json({ subject });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Gagal menambah mata pelajaran.',
      });
    }
  });

  // Admin: Hapus mata pelajaran
  app.delete('/api/admin/subjects/:id', requireRole('admin'), async (req, res) => {
    try {
      const id = String(req.params.id ?? '').trim();
      if (!id) {
        res.status(400).json({ error: 'ID mata pelajaran wajib diisi.' });
        return;
      }
      await deleteSubjectById(id);
      res.json({ ok: true });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Gagal menghapus mata pelajaran.',
      });
    }
  });

  // Admin: Impor massal siswa dan nilai (dari CSV/Excel yang diparsing di client)
  app.post('/api/admin/import', requireRole('admin'), async (req, res) => {
    try {
      const rows = req.body?.rows as ImportRowInput[];
      const result = await bulkImportRows(rows);
      res.json(result);
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Gagal mengimpor data.',
      });
    }
  });

  app.use('/api', (req, res) => {
    res.status(404).json({
      error: `Endpoint API tidak ditemukan (${req.method} ${req.path}).`,
    });
  });

  return app;
}
