/**
 * DOMAIN MODEL
 * Interfaz que consume la UI, desacoplada de la infraestructura.
 */

export interface Pet {
    id: string;
    documentId: string;
    name: string;
    race: string;
    type: string;
    gender: string;
    photoUrl: string;
    weight: string;
    birthDate: string;
    isSterilized: boolean;
}
