// useDeletePet.ts
import { useState } from "react";
import { PetService } from "../services/pet.service";
import { ApiError } from "@/lib/errors/ApiError";

export function usePetDelete() {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deletePet = async (petId: string, onSuccess?: () => void) => {
    try {
      setIsDeleting(true);
      const token = localStorage.getItem("jwt");
      if (!token) throw new ApiError("No hay sesión activa", 401);

      await PetService.deletePet(petId, token);
      onSuccess?.();
    } catch (err) {
      const apiErr =
        err instanceof Error
          ? ApiError.restore(err)
          : new ApiError("Error inesperado", 500);

      setError(apiErr.message);
    } finally {
      setIsDeleting(false);
    }
  };

  return { deletePet, isDeleting, error };
}
