import { fetcher } from "@/services/api";
import { PetResponse, PetListResponse, Pet, CreatePetRequest } from "../types";
import { ApiError } from "@/lib/errors/ApiError";
import { env } from "@/lib/config/env";

export const PetService = {
  /**
   * Obtiene las mascotas del usuario actual.
   * Lanza ApiError si la respuesta es inválida o hay errores de red.
   */
  async getMyPets(token: string): Promise<Pet[]> {
    const res = await fetcher("/pets/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res?.data || !Array.isArray(res.data)) {
      return [];
    }

    return res.data.map((p: any) => this.mapToDomain(p));
  },
  /**
   * Crea una nueva mascota.
   */
  async createPet(data: CreatePetRequest, token: string): Promise<Pet> {
    const petData = {
      name: data.name,
      type: data.type,
      race: data.race,
      gender: data.gender,
      weight: data.weight,
      birthDate: data.birthDate,
      sterilized: data.sterilized,
    };

    let photoId: number | undefined;

    // 2️⃣ Si hay foto → subir primero
    if (data.photo instanceof File) {
      const uploadForm = new FormData();
      uploadForm.append("files", data.photo);

      const uploadRes = await fetcher("/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: uploadForm,
      });

      if (!Array.isArray(uploadRes) || uploadRes.length === 0) {
        throw new ApiError("Error al subir la foto", 400, "/upload");
      }

      photoId = uploadRes[0].id;
    }

    // 3️⃣ Crear la mascota usando el photoId si existe
    const body: any = {
      data: {
        ...petData,
        ...(photoId ? { photo: photoId } : {}),
      },
    };

    const res = await fetcher("/pets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    if (!res?.data) {
      throw new ApiError("Error al crear la mascota", 400, "/pets");
    }

    return this.mapToDomain(res.data);
  },

  async deletePet(petId: string, token: string): Promise<boolean> {
    if (!token) {
      throw new ApiError("No hay sesión activa", 401);
    }

    const res = await fetcher(`/pets/${petId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res || (res && res.error)) {
      throw new ApiError("Error al eliminar la mascota", 400, `/pets/${petId}`);
    }

    return true;
  },

  async updatePet(
    documentId: string,
    data: CreatePetRequest,
    token: string
  ): Promise<Pet> {
    const petData = {
      name: data.name,
      type: data.type,
      race: data.race,
      gender: data.gender,
      weight: data.weight,
      birthDate: data.birthDate,
      sterilized: data.sterilized,
    };

    let photoId: number | undefined;

    if (data.photo instanceof File) {
      const uploadForm = new FormData();
      uploadForm.append("files", data.photo);

      const uploadRes = await fetcher("/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: uploadForm,
      });

      if (!Array.isArray(uploadRes) || uploadRes.length === 0) {
        throw new ApiError("Error al subir la foto", 400, "/upload");
      }

      photoId = uploadRes[0].id;
    }

    const body: any = {
      data: {
        ...petData,
        ...(photoId ? { photo: photoId } : {}),
      },
    };

    const res = await fetcher(`/pets/me/${documentId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    if (!res?.data) {
      throw new ApiError(
        "Error al actualizar la mascota",
        400,
        `/pets/me/${documentId}`
      );
    }

    return this.mapToDomain(res.data);
  },

  /**
   * Mapea el objeto crudo de Strapi al modelo de dominio de la aplicación.
   */
  mapToDomain(strapiPet: PetResponse): Pet {
    return {
      id: strapiPet.id.toString(),
      documentId: strapiPet.documentId,
      name: strapiPet.name,
      race: strapiPet.race,
      type: strapiPet.type.charAt(0).toUpperCase() + strapiPet.type.slice(1),
      gender:
        strapiPet.gender.charAt(0).toUpperCase() + strapiPet.gender.slice(1),
      photoUrl: strapiPet.photo?.url
        ? strapiPet.photo.url.startsWith("http")
          ? strapiPet.photo.url
          : `${env.api.mediaUrl}${strapiPet.photo.url}`
        : "/placeholder-pet.jpg",
      weight: `${strapiPet.weight} kg`,
      birthDate: strapiPet.birthDate,
      isSterilized: strapiPet.sterilized,
    };
  },
};
