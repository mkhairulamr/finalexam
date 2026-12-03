export type GradeLevel = 7 | 8 | 9;

export interface StudentProfile {
  id: string;
  nisn: string;
  fullName: string;
  gradeLevel: GradeLevel;
  classRoom: string;
}

export interface StudentSubjectGrade {
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  score: number;
  rank: number;
  totalInGrade: number;
}

export interface StudentDashboardResponse {
  student: StudentProfile;
  grades: StudentSubjectGrade[];
}

export interface SubjectItem {
  id: string;
  code: string;
  name: string;
  sortOrder: number;
}

export interface RankedScoreEntry {
  rank: number;
  studentId: string;
  nisn: string;
  fullName: string;
  classRoom: string;
  score: number;
}

export interface AdminOverviewResponse {
  subjects: SubjectItem[];
  gradeCounts: Record<GradeLevel, number>;
  storageMode: 'server';
}

export interface AdminRankingsResponse {
  subject: SubjectItem;
  gradeLevel: GradeLevel;
  totalStudents: number;
  rankings: RankedScoreEntry[];
}

export interface AdminStudentItem extends StudentProfile {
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

export type AuthSession =
  | {
      role: 'student';
      token: string;
      student: StudentProfile;
      dashboard?: StudentDashboardResponse;
    }
  | { role: 'admin'; token: string; username: string };
