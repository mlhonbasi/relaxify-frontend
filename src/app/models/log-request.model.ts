export interface LogRequest {
  contentId: string;
  category: 0 | 1 | 2 | 3;
  durationInSeconds: number;

  focusLossInSeconds?: number;
  focusLossRate?: number;
}
//Breathing = 0,
// Music = 1,
// Meditation = 2,
// Game = 3
