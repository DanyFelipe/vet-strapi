'use client';

import { useRouter } from 'next/navigation';
import React, { useEffect, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';

interface AuthModalProps {
    children: React.ReactNode;
}

export default function AuthModal({ children }: AuthModalProps) {
    const router = useRouter();

    const onDismiss = useCallback(() => {
        router.back();
    }, [router]);

    const onKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === 'Escape') onDismiss();
        },
        [onDismiss]
    );

    const { isAuthenticated } = useAuth();

    useEffect(() => {
        document.addEventListener('keydown', onKeyDown);
        // Prevent scroll when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [onKeyDown]);

    // Close modal automatically when authenticated
    useEffect(() => {
        if (isAuthenticated) {
            onDismiss();
        }
    }, [isAuthenticated, onDismiss]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-md"
                onClick={onDismiss}
            />
            <div className="relative z-10 w-full max-w-5xl transform transition-all duration-300 animate-in fade-in zoom-in-95 overflow-hidden rounded-2xl shadow-2xl">
                <button
                    onClick={onDismiss}
                    className="absolute top-2 right-2 z-20 text-foreground/40 hover:text-primary hover:scale-110 transition-all text-sm font-semibold p-2 cursor-pointer"
                >
                    ✕
                </button>
                {children}
            </div>
        </div>
    );
}
