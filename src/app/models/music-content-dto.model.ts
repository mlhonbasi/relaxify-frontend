export interface MusicContentDto {
  contentId: string;
  title: string;
  description: string;
  imagePath: string;
  isActive: boolean;
  category: number; // enum: 0-1-2
  filePath: string;
  duration: number;
}

export enum MusicCategory {
  Relaxation,
  Nature,
  Sleep,
  Instrumental,
  Focus,
  Meditation,
  NatureSounds,
  WhiteNoise,
  ASMR,
  BinauralBeats,
  Classical,
  Jazz,
  Ambient,
  LoFiHipHop,
  Soundscapes
}
