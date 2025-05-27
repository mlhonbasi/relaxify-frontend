export interface MeditationContentDto {
  contentId: string;
  title: string;
  description: string;
  imagePath: string;
  isActive: boolean
  purpose: number;
  steps: string; // JSON string (list of meditation steps)
}

export enum MeditationCategory{
  Focus = 0,
  Relax = 1,
  Sleep = 2,
  SelfCompassion = 3
}
