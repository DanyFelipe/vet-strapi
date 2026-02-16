'use client';

import { useModal } from '@/lib/hooks/useModal';
import Button from '@/components/Button';
import { X } from 'lucide-react';
import AppointmentForm from './AppointmentForm';
import { useCreateAppointment } from '../hooks/useCreateAppointment';
import type { Appointment } from '../types';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (appointment: Appointment) => void;
}

export default function CreateAppointmentModal({
    isOpen,
    onClose,
    onSuccess,
}: Props) {
    const {
        handleSubmit,
        isLoading,
        error
    } = useCreateAppointment({
        onSuccess: (appointment) => {
            onSuccess(appointment);
            onClose();
        },
    });

    // Manejo global del modal (ESC, scroll lock, etc.)
    useModal(isOpen, onClose);

    if (!isOpen) return null;

    return (
        <div className="font-sans fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl animate-fade-in zoom-in-95 flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="flex-shrink-0 p-6 pb-4 border-b border-gray-100">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-3xl font-bold text-foreground tracking-tight">
                                Agendar Cita
                            </h2>
                            <div className="h-1 w-12 bg-primary rounded-full mt-2" />
                        </div>

                        <Button
                            variant="ghost"
                            size="sm"
                            icon={X}
                            iconOnly
                            onClick={onClose}
                            aria-label="Cerrar modal"
                        />
                    </div>
                </div>

                {/* Content with scroll */}
                <div className="flex-1 overflow-y-auto p-6 pt-4">
                    <AppointmentForm
                        onSubmit={handleSubmit}
                        isLoading={isLoading}
                        error={error}
                        onCancel={onClose}
                    />
                </div>
            </div>
        </div>
    );
}
