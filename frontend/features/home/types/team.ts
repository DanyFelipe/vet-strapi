import { ImageData } from "./hero";

export interface TeamMember {
    id: string;
    name: string;
    profession: string;
    photo?: ImageData;
}

export interface TeamSection {
    title: string;
    cards: TeamMember[];
}
