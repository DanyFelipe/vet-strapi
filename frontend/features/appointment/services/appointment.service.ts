// src/features/appointments/services/appointment.service.ts

import { fetcher } from "@/services/api";
import { ApiError } from "@/lib/errors/ApiError";
import { env } from "@/lib/config/env";
import type {
  AppointmentResponse,
  Appointment,
  AppointmentListResponse,
  AppointmentSingleResponse,
  CreateAppointmentRequest,
  UpdateAppointmentRequest,
  AppointmentState,
} from "../types";

export const AppointmentService = {
  /**
   * Obtiene las citas del usuario actual.
   * Lanza ApiError si la respuesta es inválida o hay errores de red.
   */
  async getMyAppointments(token: string): Promise<Appointment[]> {
    const res = await fetcher("/appointments/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res?.data || !Array.isArray(res.data)) {
      return [];
    }

    return res.data.map((apt: AppointmentResponse) => this.mapToDomain(apt));
  },

  /**
   * Obtiene una cita específica por documentId
   */
  async getAppointmentById(
    documentId: string,
    token: string
  ): Promise<Appointment> {
    const res = await fetcher(`/appointments/me/${documentId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res?.data) {
      throw new ApiError("Cita no encontrada", 404, `/appointments/me/${documentId}`);
    }

    return this.mapToDomain(res.data);
  },

  /**
   * Crea una nueva cita.
   */
  async createAppointment(
    data: CreateAppointmentRequest,
    token: string
  ): Promise<Appointment> {
    const body = {
      data: {
        date: data.date,
        reason: data.reason,
        pet: data.pet, // documentId de la mascota
      },
    };

    const res = await fetcher("/appointments/me", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    if (!res?.data) {
      throw new ApiError("Error al crear la cita", 400, "/appointments/me");
    }

    return this.mapToDomain(res.data);
  },

  /**
   * Cancela una cita (solo si está en estado "pending")
   */
  async cancelAppointment(
    documentId: string,
    token: string
  ): Promise<Appointment> {
    const res = await fetcher(`/appointments/me/${documentId}/cancel`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res?.data) {
      throw new ApiError(
        "Error al cancelar la cita",
        400,
        `/appointments/me/${documentId}/cancel`
      );
    }

    return this.mapToDomain(res.data);
  },

  /**
   * Actualiza una cita (fecha, motivo)
   */
  async updateAppointment(
    documentId: string,
    data: UpdateAppointmentRequest,
    token: string
  ): Promise<Appointment> {
    const body = {
      data: {
        ...(data.date && { date: data.date }),
        ...(data.reason && { reason: data.reason }),
      },
    };

    const res = await fetcher(`/appointments/me/${documentId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    if (!res?.data) {
      throw new ApiError(
        "Error al actualizar la cita",
        400,
        `/appointments/me/${documentId}`
      );
    }

    return this.mapToDomain(res.data);
  },

  /**
   * Mapea el objeto crudo de Strapi al modelo de dominio de la aplicación.
   */
  mapToDomain(strapiAppointment: AppointmentResponse): Appointment {
    const appointmentDate = new Date(strapiAppointment.date);

    return {
      id: strapiAppointment.documentId,
      documentId: strapiAppointment.documentId,
      date: appointmentDate.toLocaleDateString("es-CO", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      time: appointmentDate.toLocaleTimeString("es-CO", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      state: strapiAppointment.state,
      stateLabel: this.getStateLabel(strapiAppointment.state),
      reason: this.getReasonLabel(strapiAppointment.reason),
      pet: {
        id: strapiAppointment.pet?.documentId || '', // Protección defensiva
        documentId: strapiAppointment.pet?.documentId || '',
        name: strapiAppointment.pet?.name || 'Mascota eliminada',
        type: strapiAppointment.pet?.type ? this.capitalize(strapiAppointment.pet.type) : 'Desconocido',
        race: strapiAppointment.pet?.race || 'Desconocida',
        photoUrl: strapiAppointment.pet?.photo?.url
          ? strapiAppointment.pet.photo.url.startsWith("http")
            ? strapiAppointment.pet.photo.url
            : `${env.api.mediaUrl}${strapiAppointment.pet.photo.url}`
          : "/placeholder.webp",
      },
      userName: strapiAppointment.user?.username || 'Usuario desconocido',
      userEmail: strapiAppointment.user?.email || '',
      createdAt: strapiAppointment.createdAt,
    };
  },

  /**
   * Helpers
   */
  getStateLabel(state: AppointmentState): string {
    const labels: Record<AppointmentState, string> = {
      pending: "Pendiente",
      confirmed: "Confirmada",
      completed: "Completada",
      cancelled: "Cancelada",
    };
    return labels[state];
  },

  getReasonLabel(reason: string): string {
    const labels: Record<string, string> = {
      consultation: "Consulta General",
      vaccination: "Vacunación",
      checkup: "Chequeo",
      emergency: "Emergencia",
      surgery: "Cirugía",
      grooming: "Peluquería",
    };
    return labels[reason] || this.capitalize(reason);
  },

  capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },
};