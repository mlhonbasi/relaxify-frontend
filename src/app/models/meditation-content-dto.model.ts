export interface MeditationContentDto {
  contentId: string;
  title: string;
  description: string;
  imagePath: string;
  isActive: boolean;
  steps: string; // JSON string (list of meditation steps)
}
