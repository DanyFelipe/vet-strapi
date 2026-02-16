'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { User, LoginCredentials, RegisterCredentials } from '../types';
import { AuthService } from '../services/auth.service';
import { setCookie, deleteCookie, getCookie, COOKIE_NAMES } from '@/features/auth/lib/utils/cookies';
import { decodeJWT, isTokenExpired } from '@/features/auth/lib/utils/auth';
import { AUTH_CONSTANTS } from '@/features/auth/lib/constants/auth';

interface AuthContextType {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    register: (credentials: RegisterCredentials) => Promise<void>;
    logout: () => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    /**
     * Limpia toda la información de autenticación.
     */
    const clearAuth = useCallback(() => {
        setUser(null);
        setToken(null);
        localStorage.removeItem(AUTH_CONSTANTS.STORAGE_KEYS.TOKEN);
        localStorage.removeItem(AUTH_CONSTANTS.STORAGE_KEYS.USER);
        deleteCookie(COOKIE_NAMES.AUTH_TOKEN);
    }, []);

    /**
     * Establece los datos de autenticación en todos los lugares necesarios.
     */
    const setAuthData = useCallback((jwt: string, userData: User) => {
        setToken(jwt);
        setUser(userData);
        localStorage.setItem(AUTH_CONSTANTS.STORAGE_KEYS.TOKEN, jwt);
        localStorage.setItem(AUTH_CONSTANTS.STORAGE_KEYS.USER, JSON.stringify(userData));
        setCookie(COOKIE_NAMES.AUTH_TOKEN, jwt, {
            days: 7,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax' as const, // ✅
        });
    }, []);

    /**
     * Inicializa la autenticación al montar el componente.
     * Rehidrata el estado desde localStorage/cookies.
     */
    useEffect(() => {
        const initAuth = () => {
            try {
                const cookieToken = getCookie(COOKIE_NAMES.AUTH_TOKEN);
                const storageToken = localStorage.getItem(AUTH_CONSTANTS.STORAGE_KEYS.TOKEN);
                const storedUser = localStorage.getItem(AUTH_CONSTANTS.STORAGE_KEYS.USER);

                const jwt = cookieToken || storageToken;

                if (!jwt || !storedUser) {
                    setIsLoading(false);
                    return;
                }

                if (isTokenExpired(jwt)) {
                    console.warn('Token expirado, limpiando sesión');
                    clearAuth();
                    setIsLoading(false);
                    return;
                }

                const parsedUser: User = JSON.parse(storedUser);

                if (cookieToken && !storageToken) {
                    localStorage.setItem(AUTH_CONSTANTS.STORAGE_KEYS.TOKEN, cookieToken);
                } else if (!cookieToken && storageToken) {
                    setCookie(COOKIE_NAMES.AUTH_TOKEN, storageToken, {
                        days: 7,
                        secure: process.env.NODE_ENV === 'production',
                        sameSite: 'lax' as const, // ✅
                    });
                }

                setToken(jwt);
                setUser(parsedUser);
            } catch (error) {
                console.error('Error al rehidratar sesión:', error);
                clearAuth();
            } finally {
                setIsLoading(false);
            }
        };

        initAuth();
    }, [clearAuth]);

    /**
     * Inicia sesión con credenciales.
     */
    const login = useCallback(
        async (credentials: LoginCredentials) => {
            setIsLoading(true);
            try {
                const { jwt, user: userData } = await AuthService.login(credentials);
                setAuthData(jwt, userData);

                // Redirigir a /pets después del login
                router.push(AUTH_CONSTANTS.ROUTES.PETS);
            } catch (error) {
                clearAuth();
                throw error;
            } finally {
                setIsLoading(false);
            }
        },
        [setAuthData, clearAuth, router]
    );

    /**
     * Registra un nuevo usuario.
     */
    const register = useCallback(
        async (credentials: RegisterCredentials) => {
            setIsLoading(true);
            try {
                const { jwt, user: userData } = await AuthService.register(credentials);
                setAuthData(jwt, userData);

                // Redirigir a /pets después del registro
                router.push(AUTH_CONSTANTS.ROUTES.PETS);
            } catch (error) {
                clearAuth();
                throw error;
            } finally {
                setIsLoading(false);
            }
        },
        [setAuthData, clearAuth, router]
    );

    /**
     * Cierra la sesión del usuario.
     */
    const logout = useCallback(() => {
        clearAuth();

        // Redirigir al home después del logout
        router.push(AUTH_CONSTANTS.ROUTES.HOME);
    }, [clearAuth, router]);

    /**
     * Refresca los datos del usuario desde el servidor.
     * Útil después de actualizar el perfil.
     */
    const refreshUser = useCallback(async () => {
        if (!token) return;

        try {
            const userData = await AuthService.getMe(token);
            setUser(userData);
            localStorage.setItem(AUTH_CONSTANTS.STORAGE_KEYS.USER, JSON.stringify(userData));
        } catch (error) {
            console.error('Error al refrescar usuario:', error);
            clearAuth();
        }
    }, [token, clearAuth]);

    const value: AuthContextType = {
        user,
        token,
        isLoading,
        isAuthenticated: !!user && !!token,
        login,
        register,
        logout,
        refreshUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook para acceder al contexto de autenticación.
 */
export function useAuthContext() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuthContext debe usarse dentro de un AuthProvider');
    }
    return context;
}

/**
 * Alias del hook de autenticación (más corto).
 */
export function useAuth() {
    return useAuthContext();
}