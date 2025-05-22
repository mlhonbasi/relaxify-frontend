export interface GameContentDto {
  contentId: string;
  title: string;
  description: string;
  imagePath: string;
  isActive: boolean;
  keyName: string;
  category: number; // enum GameCategory
}

export enum GameContent{
  Visual,
  HandInteraction,
}
