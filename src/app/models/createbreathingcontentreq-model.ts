export interface CreateBreathingContentRequest {
  contentRequest: {
    title: string;
    description: string;
    imagePath: string;
    isActive: boolean;
  };
  stepCount: number;
  duration: number;
  steps: string;
} 