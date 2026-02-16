/**
 * INPUT / DTOs (Data Transfer Objects)
 * Tipos específicos para lo que el cliente solicita crear.
 */

export interface CreatePetRequest {
    name: string;
    type: string;
    race: string;
    gender: string;
    weight: number;
    birthDate: string;
    sterilized: boolean;
    photo?: File;
}
