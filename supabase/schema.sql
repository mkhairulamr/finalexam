-- ============================================================================
-- PORTAL NILAI UJIAN SMP — SKEMA DATABASE SUPABASE (POSTGRESQL) & DATA DUMMY
-- ============================================================================
-- Petunjuk:
-- 1. Buka Supabase Dashboard -> SQL Editor -> New Query
-- 2. Tempel seluruh isi file ini dan klik "Run"
-- 3. Sistem menggunakan Row Level Security (RLS) ketat: akses langsung dari
--    browser (anon/authenticated) ditolak. Semua query berjalan melalui
--    API serverless (/api/*) menggunakan SUPABASE_SERVICE_ROLE_KEY.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. TABEL SISWA
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nisn TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  grade_level SMALLINT NOT NULL CHECK (grade_level IN (7, 8, 9)),
  class_room TEXT NOT NULL,
  mother_name_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. TABEL MATA PELAJARAN
CREATE TABLE IF NOT EXISTS public.subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. TABEL NILAI UJIAN
CREATE TABLE IF NOT EXISTS public.grades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  score NUMERIC(5,2) NOT NULL CHECK (score >= 0 AND score <= 100),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (student_id, subject_id)
);

-- 4. TABEL ADMIN (Fallback jika ADMIN_PASSWORD belum diset di Environment Variables)
CREATE TABLE IF NOT EXISTS public.admin_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- INDEKS PERFORMA
CREATE INDEX IF NOT EXISTS idx_students_grade_level ON public.students(grade_level);
CREATE INDEX IF NOT EXISTS idx_students_class_room ON public.students(class_room);
CREATE INDEX IF NOT EXISTS idx_grades_student_id ON public.grades(student_id);
CREATE INDEX IF NOT EXISTS idx_grades_subject_id ON public.grades(subject_id);

-- ============================================================================
-- KEAMANAN: ROW LEVEL SECURITY (RLS) KETAT
-- ============================================================================
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_accounts ENABLE ROW LEVEL SECURITY;

-- Cabut akses tabel sensitif dari peran publik anon & authenticated
REVOKE ALL ON public.students FROM anon, authenticated;
REVOKE ALL ON public.grades FROM anon, authenticated;
REVOKE ALL ON public.admin_accounts FROM anon, authenticated;
REVOKE ALL ON public.subjects FROM anon, authenticated;

-- Kebijakan eksplisit: Blokir akses langsung dari sisi klien (browser)
DROP POLICY IF EXISTS "Block direct client access on students" ON public.students;
CREATE POLICY "Block direct client access on students"
  ON public.students FOR ALL TO anon, authenticated
  USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "Block direct client access on grades" ON public.grades;
CREATE POLICY "Block direct client access on grades"
  ON public.grades FOR ALL TO anon, authenticated
  USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "Block direct client access on subjects" ON public.subjects;
CREATE POLICY "Block direct client access on subjects"
  ON public.subjects FOR ALL TO anon, authenticated
  USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "Block direct client access on admin_accounts" ON public.admin_accounts;
CREATE POLICY "Block direct client access on admin_accounts"
  ON public.admin_accounts FOR ALL TO anon, authenticated
  USING (false) WITH CHECK (false);

-- ============================================================================
-- FUNGSI BANTU SQL: PERINGKAT KOMPETISI PER MAPEL & ANGKATAN
-- ============================================================================
CREATE OR REPLACE FUNCTION public.get_subject_rankings(p_grade_level SMALLINT, p_subject_id UUID)
RETURNS TABLE (
  rank_position BIGINT,
  student_id UUID,
  nisn TEXT,
  full_name TEXT,
  class_room TEXT,
  score NUMERIC(5,2)
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    RANK() OVER (ORDER BY g.score DESC) AS rank_position,
    s.id AS student_id,
    s.nisn,
    s.full_name,
    s.class_room,
    g.score
  FROM public.grades g
  JOIN public.students s ON s.id = g.student_id
  WHERE s.grade_level = p_grade_level
    AND g.subject_id = p_subject_id
  ORDER BY g.score DESC, s.full_name ASC;
$$;

REVOKE ALL ON FUNCTION public.get_subject_rankings(SMALLINT, UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_subject_rankings(SMALLINT, UUID) TO service_role;

-- ============================================================================
-- DATA AWAL MATA PELAJARAN (OPSIONAL)
-- ============================================================================
INSERT INTO public.subjects (code, name, sort_order) VALUES
  ('INF', 'Informatika', 1),
  ('WP', 'Web Programming', 2)
ON CONFLICT (code) DO NOTHING;
