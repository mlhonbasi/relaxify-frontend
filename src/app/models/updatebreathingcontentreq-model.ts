import {BreathingStep} from './breathing-step.model';

export interface UpdateBreathingContentRequest {
  contentRequest: UpdateContentRequest;
  stepCount: number;
  duration: number;
  steps: BreathingStep[];
}

export interface UpdateContentRequest {
  title: string;
  description: string;
  imagePath: string;
  isActive: boolean;
}
