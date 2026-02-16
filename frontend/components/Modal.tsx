'use client';

import React, { useEffect, useCallback } from 'react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '5xl';
}

const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '5xl': 'max-w-5xl',
};

export default function Modal({ isOpen, onClose, title, children, maxWidth = 'md' }: Props) {
    const onKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        },
        [onClose]
    );

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', onKeyDown);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onKeyDown]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className={`relative z-10 w-full ${maxWidthClasses[maxWidth]} bg-white rounded-2xl p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-300 overflow-hidden`}>
                {title && (
                    <div className="mb-6">
                        <h2 className="text-3xl font-extrabold text-heading lowercase first-letter:uppercase">{title}</h2>
                        <div className="h-1 w-12 bg-primary rounded-full mt-2" />
                    </div>
                )}

                <button
                    onClick={onClose}
                    className="absolute top-6 right-8 text-foreground/40 hover:text-primary transition-colors cursor-pointer text-xl font-bold"
                >
                    ✕
                </button>

                <div className="relative">
                    {children}
                </div>
            </div>
        </div>
    );
}
