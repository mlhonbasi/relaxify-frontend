export interface BreathingDetailModel {
  contentId: string;
  title: string;
  description: string;
  stepCount: number;
  durationInSeconds: number;
  steps: BreathingStep[];
}

export interface BreathingStep {
  title: string;
  description: string;
  duration: number;
}
