export interface CreateMusicContentRequest {
  contentRequest: {
    title: string;
    description: string;
    imagePath: string;
    isActive: boolean;
  };
  category: number;
  filePath: string;
  duration: number;
} 