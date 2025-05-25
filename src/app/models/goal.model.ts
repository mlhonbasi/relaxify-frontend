export enum ContentCategory {
  Breathing = 0,
  Music = 1,
  Meditation = 2,
  Game = 3
}

export interface SetUserGoalRequest {
  category: ContentCategory;
  targetDays: number;
  targetMinutes: number;
  minimumDailyMinutes: number;
}
