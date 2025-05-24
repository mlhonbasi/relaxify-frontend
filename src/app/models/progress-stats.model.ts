export interface ProgressStats {
  category: string;            // örn: Meditation, Music, Breathing, Game
  usedDays: number;
  usedMinutes: number;
  targetDays: number;
  targetMinutes: number;
  completionRateDays: number;
  completionRateMinutes: number;
  goalCompleted: boolean;

  message?: string;
}
