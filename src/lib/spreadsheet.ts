import { readSheet } from 'read-excel-file/browser';
import type {
  AdminStudentItem,
  ImportRowInput,
  RankedScoreEntry,
  SubjectItem,
} from '../types';

function detectCsvDelimiter(firstLine: string): string {
  const semicolons = (firstLine.match(/;/g) || []).length;
  const commas = (firstLine.match(/,/g) || []).length;
  return semicolons > commas ? ';' : ',';
}

function parseCsvText(text: string): string[][] {
  const cleanText = text.replace(/^\uFEFF/, '');
  const firstLine = cleanText.split(/\r?\n/)[0] ?? '';
  const delimiter = detectCsvDelimiter(firstLine);

  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    const next = cleanText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentCell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && next === '\n') i++;
      currentRow.push(currentCell.trim());
      if (currentRow.some((cell) => cell !== '')) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += ch;
    }
  }

  if (currentCell !== '' || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.some((cell) => cell !== '')) {
      rows.push(currentRow);
    }
  }

  return rows;
}

function normalizeHeaderKey(header: string): string {
  return header.trim().toLowerCase().replace(/[\s_-]+/g, '');
}

const KNOWN_META_HEADERS = new Set([
  'nisn',
  'nama',
  'namasiswa',
  'namalengkap',
  'fullname',
  'kelas',
  'rombel',
  'kelasrombel',
  'classroom',
  'jenjang',
  'tingkat',
  'gradelevel',
  'ibu',
  'namaibu',
  'namaibukandung',
  'mothername',
]);

export async function parseSpreadsheetFile(file: File): Promise<ImportRowInput[]> {
  const lowerName = file.name.toLowerCase();
  let grid: string[][] = [];

  if (lowerName.endsWith('.xlsx')) {
    const rawRows = await readSheet(file);
    grid = rawRows.map((row) =>
      row.map((cell) => (cell === null || cell === undefined ? '' : String(cell).trim()))
    );
  } else if (lowerName.endsWith('.csv') || lowerName.endsWith('.txt')) {
    const text = await file.text();
    grid = parseCsvText(text);
  } else {
    throw new Error('Format file tidak didukung. Gunakan file .xlsx (Excel) atau .csv.');
  }

  if (grid.length < 2) {
    throw new Error('File kosong atau hanya berisi baris header.');
  }

  const headers = grid[0].map((h) => String(h ?? '').trim());
  const normalizedHeaders = headers.map(normalizeHeaderKey);

  const nisnIdx = normalizedHeaders.findIndex((h) => h === 'nisn');
  const nameIdx = normalizedHeaders.findIndex((h) =>
    ['nama', 'namasiswa', 'namalengkap', 'fullname'].includes(h)
  );
  const classIdx = normalizedHeaders.findIndex((h) =>
    ['kelas', 'rombel', 'kelasrombel', 'classroom'].includes(h)
  );
  const gradeIdx = normalizedHeaders.findIndex((h) =>
    ['jenjang', 'tingkat', 'gradelevel'].includes(h)
  );
  const motherIdx = normalizedHeaders.findIndex((h) =>
    ['ibu', 'namaibu', 'namaibukandung', 'mothername'].includes(h)
  );

  if (nisnIdx === -1 || nameIdx === -1 || classIdx === -1) {
    throw new Error(
      'Header wajib tidak ditemukan. Pastikan kolom "NISN", "Nama Siswa", dan "Kelas" tersedia di baris pertama.'
    );
  }

  const subjectColumns: Array<{ idx: number; label: string }> = [];
  for (let c = 0; c < headers.length; c++) {
    const norm = normalizedHeaders[c];
    if (!norm || KNOWN_META_HEADERS.has(norm)) continue;
    subjectColumns.push({ idx: c, label: headers[c] });
  }

  const parsedRows: ImportRowInput[] = [];
  for (let r = 1; r < grid.length; r++) {
    const row = grid[r];
    if (!row || row.every((cell) => !cell)) continue;

    const nisn = String(row[nisnIdx] ?? '').trim();
    const fullName = String(row[nameIdx] ?? '').trim();
    const classRoom = String(row[classIdx] ?? '')
      .trim()
      .replace(/\s*-\s*/g, ' - ')
      .replace(/\s+/g, ' ');
    const rawGrade = gradeIdx >= 0 ? String(row[gradeIdx] ?? '').trim() : '';
    const motherName = motherIdx >= 0 ? String(row[motherIdx] ?? '').trim() : undefined;

    let gradeLevel: number | undefined;
    if (rawGrade && [7, 8, 9].includes(Number(rawGrade))) {
      gradeLevel = Number(rawGrade);
    } else if (/^viii(?:\b|[\s-])/i.test(classRoom) || /^8/.test(classRoom)) {
      gradeLevel = 8;
    } else if (/^vii(?:\b|[\s-])/i.test(classRoom) || /^7/.test(classRoom)) {
      gradeLevel = 7;
    } else if (/^ix(?:\b|[\s-])/i.test(classRoom) || /^9/.test(classRoom)) {
      gradeLevel = 9;
    }

    const scores: Record<string, number> = {};
    for (const col of subjectColumns) {
      const rawVal = String(row[col.idx] ?? '').trim().replace(',', '.');
      if (!rawVal) continue;
      const num = Number(rawVal);
      if (!Number.isNaN(num)) {
        scores[col.label] = num;
      }
    }

    parsedRows.push({
      nisn,
      fullName,
      classRoom,
      gradeLevel,
      motherName: motherName || undefined,
      scores,
    });
  }

  if (parsedRows.length === 0) {
    throw new Error('Tidak ada baris data siswa yang dapat dibaca dari file.');
  }

  return parsedRows;
}

export function downloadImportTemplateCsv(subjects: SubjectItem[]) {
  const subjectNames =
    subjects.length > 0
      ? subjects.map((s) => s.name)
      : ['Informatika', 'Web Programming'];

  const headers = ['NISN', 'Nama Siswa', 'Kelas', 'Nama Ibu Kandung', ...subjectNames];
  const sampleRow1 = [
    '0091003001',
    'Budi Santoso',
    'VII - Ibnu',
    'Siti Aminah',
    ...subjectNames.map((_, idx) => String(85 + (idx % 10))),
  ];
  const sampleRow2 = [
    '0081003001',
    'Siti Nurhaliza',
    'VIII - Ubay',
    'Dewi Kartika',
    ...subjectNames.map((_, idx) => String(88 + (idx % 9))),
  ];

  const csvContent =
    '\uFEFF' +
    [headers, sampleRow1, sampleRow2]
      .map((row) => row.map((v) => `"${v.replace(/"/g, '""')}"`).join(','))
      .join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'template_impor_nilai_smp.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportRankingsCsv(
  gradeLevel: number,
  subjectName: string,
  rankings: RankedScoreEntry[]
) {
  const headers = ['Peringkat', 'NISN', 'Nama Siswa', 'Kelas', 'Nilai'];
  const rows = rankings.map((r) => [
    String(r.rank),
    r.nisn,
    r.fullName,
    r.classRoom,
    String(r.score),
  ]);

  const csvContent =
    '\uFEFF' +
    [headers, ...rows]
      .map((row) => row.map((v) => `"${v.replace(/"/g, '""')}"`).join(','))
      .join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const safeSubject = subjectName.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  link.download = `peringkat_kelas_${gradeLevel}_${safeSubject}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportStudentsCsv(
  gradeLevel: number,
  subjects: SubjectItem[],
  students: AdminStudentItem[]
) {
  const headers = ['NISN', 'Nama Siswa', 'Kelas', ...subjects.map((s) => s.name)];
  const rows = students.map((st) => [
    st.nisn,
    st.fullName,
    st.classRoom,
    ...subjects.map((sub) =>
      st.scores[sub.id] !== undefined ? String(st.scores[sub.id]) : ''
    ),
  ]);

  const csvContent =
    '\uFEFF' +
    [headers, ...rows]
      .map((row) => row.map((v) => `"${v.replace(/"/g, '""')}"`).join(','))
      .join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `data_nilai_kelas_${gradeLevel}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
