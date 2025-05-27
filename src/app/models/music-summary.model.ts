export interface MusicSummary {
  todayDurationInMinutes: number;
  mostPlayed: {
    contentId: string;
    title: string;
    playCount: number;
  } | null;
  lastPlayed: {
    contentId: string;
    title: string;
    playedAt: string;
  } | null;
}
export type SummaryRange = 'today' | 'week' | 'month' | 'all';
