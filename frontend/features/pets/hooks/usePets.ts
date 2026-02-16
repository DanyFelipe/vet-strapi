"use client";

import { useState, useEffect, useCallback } from "react";
import type { Pet } from "@/features/pets/types";
import { PetService } from "@/features/pets/services/pet.service";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ApiError } from "@/lib/errors/ApiError";

/**
 * Senior Note:
 * Hook encargado de la orquestación de datos de mascotas.
 * centraliza el manejo de estados de carga, error y re-fetch.
 */
export function usePets() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);
  const { user } = useAuth();

  const fetchPets = useCallback(async () => {
    const token = localStorage.getItem("jwt");
    if (!token || !user) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const response = await PetService.getMyPets(token);
      setPets(response);
      setError(null);
    } catch (err: any) {
      setError(ApiError.restore(err));
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchPets();
  }, [fetchPets]);

  return {
    pets,
    isLoading,
    error,
    refetch: fetchPets,
  };
}
