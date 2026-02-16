// src/features/appointments/types/index.ts

/**
 * ============================================
 * STRAPI RESPONSES
 * ============================================
 */

export interface AppointmentResponse {
  id: number;
  documentId: string;
  date: string;
  state: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  reason: string;
  pet: {
    id: number;
    documentId: string;
    name: string;
    type: string;
    race: string;
    photo?: {
      id: number;
      url: string;
    };
  };
  user: {
    id: number;
    username: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface AppointmentListResponse {
  data: AppointmentResponse[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface AppointmentSingleResponse {
  data: AppointmentResponse;
}

/**
 * ============================================
 * DOMAIN MODELS
 * ============================================
 */

export interface Appointment {
  id: string;
  documentId: string;
  date: string;
  time: string;
  state: AppointmentState;
  stateLabel: string;
  reason: string;
  pet: {
    id: string;
    documentId: string;
    name: string;
    type: string;
    race: string;
    photoUrl: string;
  };
  userName: string;
  userEmail: string;
  createdAt: string;
}

export type AppointmentState = 'pending' | 'confirmed' | 'completed' | 'cancelled';

/**
 * ============================================
 * REQUEST TYPES
 * ============================================
 */

export interface CreateAppointmentRequest {
  date: string;
  reason: string;
  pet: string;
}

export interface UpdateAppointmentRequest {
  date?: string;
  reason?: string;
  state?: AppointmentState;
}

/**
 * ============================================
 * ENUMS / CONSTANTS
 * ============================================
 */

export const APPOINTMENT_STATE_LABELS: Record<AppointmentState, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmada',
  completed: 'Completada',
  cancelled: 'Cancelada',
};

export const APPOINTMENT_REASONS = [
  { value: 'consultation', label: 'Consulta General' },
  { value: 'vaccination', label: 'Vacunación' },
  { value: 'checkup', label: 'Chequeo' },
  { value: 'emergency', label: 'Emergencia' },
  { value: 'surgery', label: 'Cirugía' },
  { value: 'grooming', label: 'Peluquería' },
] as const;