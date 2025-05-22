export interface GameContentDto {
  contentId: string;
  title: string;
  description: string;
  imagePath: string;
  isActive : boolean;
  keyName : string;
  category : number;
  isFavorite : boolean;
}

export enum GameCategory {
  Visual,
  HandInteraction,
}
