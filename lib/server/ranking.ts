export interface ScoreEntry {
  studentId: string;
  nisn: string;
  fullName: string;
  classRoom: string;
  score: number;
}

export interface RankedScoreEntry extends ScoreEntry {
  rank: number;
}

/**
 * Standard competition ranking ("1224" ranking) for a single subject within a single grade cohort.
 * Tied scores receive identical rank; subsequent ranks skip by the number of tied entries.
 */
export function computeSubjectRanking(entries: ScoreEntry[]): RankedScoreEntry[] {
  const sorted = [...entries].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.fullName.localeCompare(b.fullName, 'id');
  });

  const ranked: RankedScoreEntry[] = [];
  let prevRank = 1;

  for (let i = 0; i < sorted.length; i++) {
    const item = sorted[i];
    if (i === 0) {
      prevRank = 1;
    } else if (item.score !== sorted[i - 1].score) {
      prevRank = i + 1;
    }
    ranked.push({
      ...item,
      rank: prevRank,
    });
  }

  return ranked;
}
