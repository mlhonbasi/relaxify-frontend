export interface ProgressStats {
  category: string;            // örn: Meditation, Music, Breathing, Game
  usedDays: number;
  usedMinutes: number;
  targetDays: number;
  targetMinutes: number;
  completionRateDays: number;
  completionRateMinutes: number;
  goalCompleted: boolean;
  activeDates: string[];
  weeklyStatus?: { day: string, active: boolean }[];
  message?: string;
}
