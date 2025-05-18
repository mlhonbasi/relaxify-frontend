export interface MeditationDetailModel {
  contentId: string;
  title: string;
  description: string;
  imagePath: string;
  duration: number;
  steps: MeditationStep[];
}

export interface MeditationStep {
  title: string;
  description: string;
}
