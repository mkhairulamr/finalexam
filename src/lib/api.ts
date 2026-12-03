import type {
  AdminOverviewResponse,
  AdminRankingsResponse,
  AdminStudentItem,
  GradeLevel,
  ImportResult,
  ImportRowInput,
  StudentDashboardResponse,
  StudentProfile,
  SubjectItem,
} from '../types';

async function requestJson<T>(
  url: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      res.ok
        ? 'Endpoint API tidak mengembalikan JSON (periksa routing /api di server).'
        : `Permintaan gagal (${res.status})`
    );
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      typeof data?.error === 'string'
        ? data.error
        : `Permintaan gagal (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

export function fetchAdminStatus() {
  return requestJson<{ needsSetup: boolean; storageMode: 'server' }>(
    '/api/auth/admin-status'
  );
}

export function loginStudent(nisn: string, motherName: string) {
  return requestJson<{
    token: string;
    student: StudentProfile;
    dashboard: StudentDashboardResponse;
  }>('/api/auth/student', {
    method: 'POST',
    body: JSON.stringify({ nisn, motherName }),
  });
}

export function loginAdmin(username: string, password: string) {
  return requestJson<{ token: string; admin: { username: string } }>(
    '/api/auth/admin',
    {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }
  );
}

export function setupInitialAdmin(username: string, password: string) {
  return requestJson<{ token: string; admin: { username: string } }>(
    '/api/auth/admin-setup',
    {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }
  );
}

export function fetchStudentDashboard(token: string) {
  return requestJson<StudentDashboardResponse>('/api/student/me', {}, token);
}

export function fetchAdminOverview(token: string) {
  return requestJson<AdminOverviewResponse>('/api/admin/overview', {}, token);
}

export function fetchAdminRankings(
  token: string,
  gradeLevel: GradeLevel,
  subjectId: string
) {
  const params = new URLSearchParams({
    gradeLevel: String(gradeLevel),
    subjectId,
  });
  return requestJson<AdminRankingsResponse>(
    `/api/admin/rankings?${params.toString()}`,
    {},
    token
  );
}

export function fetchAdminStudents(token: string, gradeLevel: GradeLevel) {
  const params = new URLSearchParams({ gradeLevel: String(gradeLevel) });
  return requestJson<{ students: AdminStudentItem[] }>(
    `/api/admin/students?${params.toString()}`,
    {},
    token
  );
}

export function saveAdminStudent(
  token: string,
  payload: {
    id?: string;
    nisn: string;
    fullName: string;
    gradeLevel: GradeLevel;
    classRoom: string;
    motherName?: string;
    scores: Record<string, number>;
  }
) {
  return requestJson<{ student: StudentProfile }>(
    '/api/admin/students',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    },
    token
  );
}

export function deleteAdminStudent(token: string, id: string) {
  return requestJson<{ ok: boolean }>(
    `/api/admin/students/${encodeURIComponent(id)}`,
    { method: 'DELETE' },
    token
  );
}

export function createAdminSubject(token: string, code: string, name: string) {
  return requestJson<{ subject: SubjectItem }>(
    '/api/admin/subjects',
    {
      method: 'POST',
      body: JSON.stringify({ code, name }),
    },
    token
  );
}

export function deleteAdminSubject(token: string, id: string) {
  return requestJson<{ ok: boolean }>(
    `/api/admin/subjects/${encodeURIComponent(id)}`,
    { method: 'DELETE' },
    token
  );
}

export function importAdminRows(token: string, rows: ImportRowInput[]) {
  return requestJson<ImportResult>(
    '/api/admin/import',
    {
      method: 'POST',
      body: JSON.stringify({ rows }),
    },
    token
  );
}
