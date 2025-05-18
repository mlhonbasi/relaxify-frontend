export interface MusicListModel {
  contentId: string;
  title: string;
  imagePath: string;
  filePath: string;
  isFavorite: boolean;

  isPlaying?: boolean;
}
