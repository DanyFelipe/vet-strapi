'use client';

import React from 'react';
import { useModal } from '@/lib/hooks/useModal';
import Button from './Button';
import { AlertTriangle, X } from 'lucide-react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'danger' | 'warning' | 'info';
    isLoading?: boolean;
    error?: string | null;
}

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title = '¿Estás seguro?',
    message,
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar',
    variant = 'danger',
    isLoading = false,
    error = null,
}: Props) {
    // Manejo de eventos de teclado y scroll
    useModal(isOpen, onClose);

    if (!isOpen) return null;

    const variantColors = {
        danger: {
            icon: 'text-rose-500',
            bg: 'bg-rose-50',
            button: 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-200',
        },
        warning: {
            icon: 'text-amber-500',
            bg: 'bg-amber-50',
            button: 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-200',
        },
        info: {
            icon: 'text-blue-500',
            bg: 'bg-blue-50',
            button: 'bg-blue-500 hover:bg-blue-600 text-white shadow-blue-200',
        },
    };

    const colors = variantColors[variant];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop with Glassmorphism */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-md animate-fade-in"
                onClick={onClose}
            />

            {/* Modal Card */}
            <div className="relative z-10 w-full max-w-md bg-white rounded-[2rem] shadow-2xl animate-fade-in zoom-in-95 overflow-hidden">
                {/* Header - Close Button */}
                <div className="absolute top-4 right-4">
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={X}
                        iconOnly
                        onClick={onClose}
                        className="rounded-full hover:bg-gray-100"
                    />
                </div>

                <div className="p-8 pt-10 text-center">
                    {/* Icon Section */}
                    <div className={`w-20 h-20 ${colors.bg} rounded-[2rem] flex items-center justify-center mx-auto mb-6`}>
                        <AlertTriangle className={`w-10 h-10 ${colors.icon}`} />
                    </div>

                    <h2 className="text-2xl font-black text-heading mb-4 tracking-tight">
                        {title}
                    </h2>

                    <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                        {message}
                    </p>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm text-left rounded-r-xl animate-shake">
                            {error}
                        </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                            variant="secondary"
                            size="lg"
                            className="flex-1 rounded-2xl order-2 sm:order-1"
                            onClick={onClose}
                            disabled={isLoading}
                        >
                            {cancelLabel}
                        </Button>
                        <Button
                            variant="primary"
                            size="lg"
                            className={`flex-1 rounded-2xl shadow-lg order-1 sm:order-2 ${variant === 'danger' ? colors.button : ''}`}
                            onClick={onConfirm}
                            isLoading={isLoading}
                        >
                            {confirmLabel}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
