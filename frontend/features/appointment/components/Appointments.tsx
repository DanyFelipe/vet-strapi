'use client';

import { useState } from 'react';
import { useAppointments } from '../hooks/useAppointments';
import { useAppointmentCancel } from '../hooks/useAppointmentCancel';
import AppointmentCard from './AppointmentCard';
import CreateAppointmentModal from './CreateAppointmentModal';
import ConfirmModal from '@/components/ConfirmModal';
import Button from '@/components/Button';
import { CalendarPlus, Loader2 } from 'lucide-react';

export default function Appointments() {
    const { appointments, isLoading, error, refetch } = useAppointments();
    const { cancelAppointment, isCancelling, error: cancelError } = useAppointmentCancel();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [appointmentToCancel, setAppointmentToCancel] = useState<any | null>(null);

    if (error) {
        throw error;
    }

    return (
        <div className="font-sans bg-secondary-background min-h-screen py-12 px-6">
            <div className="max-w-7xl mx-auto w-full animate-fade-in">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-5xl font-bold text-foreground mb-6 tracking-tight">
                            Mis Citas
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
                            Gestiona tus próximas visitas y mantén al día la salud de tus mascotas.
                        </p>
                    </div>

                    <Button
                        variant="primary"
                        size="md"
                        icon={CalendarPlus}
                        className="shadow-lg h-14 px-8 rounded-2xl text-lg"
                        onClick={() => setIsModalOpen(true)}
                    >
                        Agendar Cita
                    </Button>
                </div>

                {/* Content */}
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="w-12 h-12 text-primary animate-spin" />
                        <p className="text-muted-foreground font-medium animate-pulse">
                            Cargando tus citas...
                        </p>
                    </div>
                ) : appointments.length === 0 ? (
                    <div className="bg-white rounded-[2.5rem] p-16 text-center shadow-sm border border-gray-100 max-w-3xl mx-auto">
                        <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
                            <CalendarPlus className="w-12 h-12 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold text-heading mb-4">
                            No tienes citas agendadas
                        </h2>
                        <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto">
                            Parece que aún no has programado ninguna visita. ¡Agrego una ahora para cuidar a tu mascota!
                        </p>
                        <Button
                            variant="primary"
                            size="md"
                            onClick={() => setIsModalOpen(true)}
                            className="px-10 rounded-2xl shadow-xl shadow-primary/20"
                        >
                            Agendar mi primera cita
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {appointments.map((appointment) => (
                            <AppointmentCard
                                key={appointment.documentId}
                                appointment={appointment}
                                onCancelClick={setAppointmentToCancel}
                                isCancelling={appointmentToCancel?.documentId === appointment.documentId && isCancelling}
                            />
                        ))}
                    </div>
                )}

                {/* Modal de Creación */}
                <CreateAppointmentModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSuccess={() => {
                        refetch();
                        setIsModalOpen(false);
                    }}
                />

                {/* Modal de Confirmación de Cancelación */}
                <ConfirmModal
                    isOpen={appointmentToCancel !== null}
                    onClose={() => setAppointmentToCancel(null)}
                    onConfirm={() => {
                        if (appointmentToCancel?.documentId) {
                            cancelAppointment(appointmentToCancel.documentId, () => {
                                refetch();
                                setAppointmentToCancel(null);
                            });
                        }
                    }}
                    title="¿Cancelar Cita?"
                    message={`¿Estás seguro de que quieres cancelar la cita de ${appointmentToCancel?.pet?.name}?`}
                    confirmLabel="Sí, cancelar"
                    isLoading={isCancelling}
                    error={cancelError}
                    variant="danger"
                />
            </div>
        </div>
    );
}
