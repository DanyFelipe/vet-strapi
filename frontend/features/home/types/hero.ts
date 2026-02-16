export interface ImageData {
  url: string;
  alternativeText?: string;
}

export interface HeroData {
  title: string;
  description: string;
  image?: ImageData;
}