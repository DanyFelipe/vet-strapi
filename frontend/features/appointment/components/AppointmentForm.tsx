'use client';

import React, { useEffect, useState } from 'react';
import Button from '@/components/Button';
import { APPOINTMENT_REASONS } from '../types';
import { usePets } from '../../pets/hooks/usePets';
import { Calendar, Clock, ClipboardList, PawPrint } from 'lucide-react';

interface Props {
    isLoading: boolean;
    error: string | null;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
    onCancel: () => void;
}

export default function AppointmentForm({
    isLoading,
    error,
    onSubmit,
    onCancel,
}: Props) {
    const { pets, isLoading: isLoadingPets } = usePets();

    return (
        <form onSubmit={onSubmit} className="space-y-6">
            {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-xl animate-shake">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Pet Selection */}
                <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-heading flex items-center gap-2">
                        <PawPrint className="w-4 h-4 text-primary" />
                        Selecciona tu Mascota
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {isLoadingPets ? (
                            <div className="col-span-full py-4 text-center text-gray-400 text-sm italic">
                                Cargando mascotas...
                            </div>
                        ) : pets.length === 0 ? (
                            <div className="col-span-full py-4 text-center text-gray-400 text-sm italic bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                                No tienes mascotas registradas aún.
                            </div>
                        ) : (
                            pets.map((pet) => (
                                <label key={pet.documentId} className="relative cursor-pointer group">
                                    <input
                                        type="radio"
                                        name="pet"
                                        value={pet.documentId}
                                        required
                                        className="peer hidden"
                                    />
                                    <div className="flex flex-col items-center p-3 rounded-2xl border-2 border-gray-100 bg-white hover:border-primary/30 peer-checked:border-primary peer-checked:bg-primary/5 transition-all text-center">
                                        <div className="w-12 h-12 rounded-full overflow-hidden mb-2 bg-gray-100 ring-2 ring-transparent peer-checked:ring-primary/20 transition-all">
                                            <img
                                                src={pet.photoUrl}
                                                alt={pet.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <span className="text-xs font-bold text-heading truncate w-full">
                                            {pet.name}
                                        </span>
                                    </div>
                                </label>
                            ))
                        )}
                    </div>
                </div>

                {/* Date */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-heading flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        Fecha y Hora
                    </label>
                    <input
                        name="date"
                        type="datetime-local"
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-700"
                    />
                </div>

                {/* Reason */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-heading flex items-center gap-2">
                        <ClipboardList className="w-4 h-4 text-primary" />
                        Motivo de la Cita
                    </label>
                    <select
                        name="reason"
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                    >
                        <option value="">Selecciona un motivo</option>
                        {APPOINTMENT_REASONS.map((reason) => (
                            <option key={reason.value} value={reason.value}>
                                {reason.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="flex gap-3 pt-6 border-t border-gray-50">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={onCancel}
                    className="flex-1 rounded-2xl h-12"
                >
                    Cancelar
                </Button>
                <Button
                    type="submit"
                    isLoading={isLoading}
                    disabled={pets.length === 0}
                    className="flex-1 rounded-2xl h-12 shadow-lg shadow-primary/20"
                >
                    Agendar Cita
                </Button>
            </div>
        </form>
    );
}
