export interface UpdateMeditationContentRequest {
  contentRequest: {
    title: string;
    description: string;
    imagePath: string;
    isActive: boolean;
    purpose : number;
  };
  steps: string;
}
