'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext'; // ✅ Importar useAuth
import { AUTH_CONSTANTS } from '../lib/constants/auth';

/**
 * Hook que requiere autenticación.
 * Redirige al login si el usuario no está autenticado.
 */
export function useRequireAuth(redirectTo: string = AUTH_CONSTANTS.ROUTES.LOGIN) {
    const { user, isLoading, isAuthenticated } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push(redirectTo);
        }
    }, [isAuthenticated, isLoading, redirectTo, router]);

    return {
        user,
        isLoading,
        isAuthenticated,
    };
}