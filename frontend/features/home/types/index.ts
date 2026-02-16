import { HeroData } from "./hero";
import { ServicesSection } from "./service";
import { TeamSection } from "./team";


export interface HomeData {
  hero: HeroData;
  services: ServicesSection;
  team: TeamSection;
}


export * from "./hero";
export * from "./service";
export * from "./team";