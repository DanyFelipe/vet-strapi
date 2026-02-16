'use client';

import React from 'react';
import { Calendar, Clock, ClipboardList, CheckCircle2, Clock3, XCircle, Trash2 } from 'lucide-react';
import type { Appointment, AppointmentState } from '../types';
import Button from '@/components/Button';

interface Props {
    appointment: Appointment;
    onCancelClick?: (appointment: Appointment) => void;
    isCancelling?: boolean;
}

const statusConfig: Record<AppointmentState, { icon: any; color: string; bgColor: string }> = {
    pending: {
        icon: Clock3,
        color: 'text-amber-600',
        bgColor: 'bg-amber-50',
    },
    confirmed: {
        icon: CheckCircle2,
        color: 'text-emerald-600',
        bgColor: 'bg-emerald-50',
    },
    completed: {
        icon: CheckCircle2,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
    },
    cancelled: {
        icon: XCircle,
        color: 'text-rose-600',
        bgColor: 'bg-rose-50',
    },
};

export default function AppointmentCard({ appointment, onCancelClick, isCancelling }: Props) {
    const status = statusConfig[appointment.state] || statusConfig.pending;
    const StatusIcon = status.icon;

    const isPending = appointment.state === 'pending';

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all group">
            <div className="flex items-start gap-4">
                {/* Pet Image */}
                <div className="relative flex-shrink-0">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden ring-4 ring-gray-50 group-hover:ring-primary/10 transition-all">
                        <img
                            src={appointment.pet.photoUrl}
                            alt={appointment.pet.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className={`absolute -bottom-2 -right-2 p-1.5 rounded-xl shadow-sm ${status.bgColor} ${status.color}`}>
                        <StatusIcon className="w-4 h-4" />
                    </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="text-xl font-bold text-heading truncate">
                            {appointment.pet.name}
                        </h3>

                        <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${status.bgColor} ${status.color}`}>
                                {appointment.stateLabel}
                            </span>

                            {isPending && onCancelClick && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    icon={Trash2}
                                    iconOnly
                                    className="hover:bg-rose-50 hover:text-rose-600 rounded-xl"
                                    onClick={() => onCancelClick(appointment)}
                                    isLoading={isCancelling}
                                    aria-label="Cancelar cita"
                                />
                            )}
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span>{appointment.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4 text-primary" />
                            <span>{appointment.time}</span>
                        </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-50 flex items-start gap-2">
                        <ClipboardList className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-heading leading-tight">
                            {appointment.reason}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
