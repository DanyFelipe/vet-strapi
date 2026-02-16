import { ImageData } from "./hero";

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  image?: ImageData;
}

export interface ServicesSection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  cards: ServiceCard[];
}