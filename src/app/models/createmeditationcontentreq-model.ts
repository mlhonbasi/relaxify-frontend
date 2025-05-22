export interface CreateMeditationContentRequest {
  contentRequest: {
    title: string;
    description: string;
    imagePath: string;
    isActive: boolean;
  };
  steps: string;
} 