import {ContentCategory} from './content-category.model';

export interface ContentDto {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: ContentCategory // 0: Breathing, 1: Music, vs.
  createdAt: string;
  isActive: boolean;
}
