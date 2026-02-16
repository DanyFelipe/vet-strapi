/**
 * INFRASTRUCTURE TYPES (API Responses)
 * Reflejan el esquema exacto de Strapi.
 */

export interface PetResponse {
    id: number;
    documentId: string;
    name: string;
    type: string;
    race: string;
    gender: string;
    photo?: {
        url: string;
        alternativeText?: string;
    };
    sterilized: boolean;
    weight: number;
    birthDate: string;
    medicalNotes: any;
    createdAt: string;
}

export interface PetListResponse {
    data: PetResponse[];
    meta: {
        pagination: {
            total: number;
        };
    };
}
