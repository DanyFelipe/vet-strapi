'use client';

import { useState } from "react";
import { AppointmentService } from "../services/appointment.service";
import { ApiError } from "@/lib/errors/ApiError";

export function useAppointmentCancel() {
    const [isCancelling, setIsCancelling] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const cancelAppointment = async (documentId: string, onSuccess?: () => void) => {
        try {
            setIsCancelling(true);
            setError(null);

            const token = localStorage.getItem("jwt");
            if (!token) throw new ApiError("No hay sesión activa", 401);

            await AppointmentService.cancelAppointment(documentId, token);
            onSuccess?.();
        } catch (err: any) {
            const apiErr = ApiError.restore(err);
            setError(apiErr.message);
        } finally {
            setIsCancelling(false);
        }
    };

    return { cancelAppointment, isCancelling, error };
}
