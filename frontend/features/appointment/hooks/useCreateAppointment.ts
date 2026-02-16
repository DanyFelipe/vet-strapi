"use client";

import { useState } from "react";
import { AppointmentService } from "../services/appointment.service";
import type { CreateAppointmentRequest, Appointment } from "../types";
import { ApiError } from "@/lib/errors/ApiError";
import { isNotEmpty } from "@/lib/utils/validators";

interface UseCreateAppointmentProps {
    onSuccess?: (appointment: Appointment) => void;
}

const validateAppointment = (data: CreateAppointmentRequest): string | null => {
    if (!isNotEmpty(data.date)) return "La fecha y hora son obligatorias";
    if (!isNotEmpty(data.reason)) return "El motivo es obligatorio";
    if (!isNotEmpty(data.pet)) return "Debes seleccionar una mascota";
    return null;
};

export function useCreateAppointment({ onSuccess }: UseCreateAppointmentProps = {}) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            const token = localStorage.getItem("jwt");
            if (!token) throw new ApiError("No hay sesión activa", 401);

            const formData = new FormData(e.currentTarget);
            const data: CreateAppointmentRequest = {
                date: formData.get("date") as string,
                reason: formData.get("reason") as string,
                pet: formData.get("pet") as string,
            };

            const validationError = validateAppointment(data);
            if (validationError) {
                setError(validationError);
                return;
            }

            const result = await AppointmentService.createAppointment(data, token);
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

    return {
        isLoading,
        error,
        handleSubmit,
    };
}
