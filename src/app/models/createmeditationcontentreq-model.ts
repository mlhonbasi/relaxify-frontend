import {MeditationCategory} from './meditation-content-dto.model';

export interface CreateMeditationContentRequest {
  contentRequest: {
    title: string;
    description: string;
    imagePath: string;
    isActive: boolean;
  };
  steps: string;
  purpose: MeditationCategory;
}
