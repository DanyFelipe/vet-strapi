"use client";

import { useState, useCallback, useEffect } from "react";
import { PetService } from "../services/pet.service";
import type { CreatePetRequest, Pet } from "../types";
import { ApiError } from "@/lib/errors/ApiError";
import {
  isNotEmpty,
  isValidWeightKg,
  isValidImage,
} from "@/lib/utils/validators";

interface UsePetFormProps {
  onSuccess?: (pet: Pet) => void;
  initialData?: Pet;
}

/* =========================
   Helpers (funciones puras)
   ========================= */

const validatePet = (
  data: CreatePetRequest,
  file?: File | null,
): string | null => {
  if (!isNotEmpty(data.name)) return "El nombre es obligatorio";
  if (!isNotEmpty(data.type)) return "El tipo es obligatorio";
  if (!isValidWeightKg(data.weight)) return "El peso debe ser mayor a 0";
  if (!isNotEmpty(data.birthDate))
    return "La fecha de nacimiento es obligatoria";
  if (file && !isValidImage(file))
    return "La imagen debe ser JPG, PNG o WEBP y menor a 5MB";
  return null;
};

const buildPetPayload = (
  form: HTMLFormElement,
  file: File | null,
): CreatePetRequest => {
  const formData = new FormData(form);

  return {
    name: formData.get("name") as string,
    type: formData.get("type") as string,
    race: formData.get("race") as string,
    gender: formData.get("gender") as string,
    weight: Number(formData.get("weight")),
    birthDate: formData.get("birthDate") as string,
    sterilized: formData.get("sterilized") === "true",
    photo: file || undefined,
  };
};

/* =========================
   Hook
   ========================= */

export function usePetForm({ onSuccess, initialData }: UsePetFormProps = {}) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    initialData?.photoUrl || null,
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  /* -------- Effects -------- */

  useEffect(() => {
    if (initialData?.photoUrl) {
      setPreviewUrl(initialData.photoUrl);
    } else {
      setPreviewUrl(null);
      setSelectedFile(null);
    }
  }, [initialData]);

  /* -------- Handlers -------- */

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    },
    [],
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("jwt");
      if (!token) throw new ApiError("No hay sesión activa", 401);

      const data = buildPetPayload(e.currentTarget, selectedFile);

      const validationError = validatePet(data, selectedFile);
      if (validationError) {
        setError(validationError);
        return;
      }

      const result = initialData?.documentId
        ? await PetService.updatePet(initialData.documentId, data, token)
        : await PetService.createPet(data, token);

      onSuccess?.(result);
    } catch (err) {
      const apiErr =
        err instanceof Error
          ? ApiError.restore(err)
          : new ApiError("Error inesperado", 500);

      setError(apiErr.message);
    } finally {
      setIsLoading(false);
    }
  };

  /* -------- Public API -------- */

  return {
    isLoading,
    error,
    previewUrl,
    handleSubmit,
    handleFileChange,
    isEditing: Boolean(initialData),
  };
}
