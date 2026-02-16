"use client";

import { useState, useEffect, useCallback } from "react";
import type { Appointment } from "../types";
import { AppointmentService } from "../services/appointment.service";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ApiError } from "@/lib/errors/ApiError";

/**
 * Senior Note:
 * Hook encargado de la orquestación de datos de citas.
 * centraliza el manejo de estados de carga, error y re-fetch.
 */
export function useAppointments() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<ApiError | null>(null);
    const { user } = useAuth();

    const fetchAppointments = useCallback(async () => {
        const token = localStorage.getItem("jwt");
        if (!token || !user) {
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);
            const response = await AppointmentService.getMyAppointments(token);
            setAppointments(response);
            setError(null);
        } catch (err: any) {
            setError(ApiError.restore(err));
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchAppointments();
    }, [fetchAppointments]);

    return {
        appointments,
        isLoading,
        error,
        refetch: fetchAppointments,
    };
}
