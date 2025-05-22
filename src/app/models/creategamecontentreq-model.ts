export interface CreateGameContentRequest {
  contentRequest: {
    title: string;
    description: string;
    imagePath: string;
    isActive: boolean;
  };
  keyName: string;
  gameCategory: number;
} 