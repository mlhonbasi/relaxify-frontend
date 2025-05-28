export interface MeditationListModel {
  contentId: string;
  title: string;
  description: string;
  imagePath: string;
  duration: number;
  isFavorite: boolean;
  purpose: MeditationPurpose;
}
export enum MeditationPurpose {
  Focus = 0,
  Relax = 1,
  Sleep = 2,
  SelfCompassion = 3
}
