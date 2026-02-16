'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './useAuth';

export function useLoginForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [validationErrors, setValidationErrors] = useState<{ [key: string]: boolean }>({});

    const { login, isLoading } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setValidationErrors({});

        const formData = new FormData(e.currentTarget);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        if (!email || !password) return;

        try {
            await login({ identifier: email, password });
            router.refresh();
        } catch (err: any) {
            // Mostramos el mensaje exacto que viene del backend (ej: "Invalid identifier or password")
            setError(err.message || 'Error al iniciar sesión');
            setValidationErrors({ email: true, password: true });
        }
    };

    const togglePassword = () => setShowPassword(!showPassword);

    return {
        showPassword,
        error,
        validationErrors,
        isLoading,
        handleSubmit,
        togglePassword
    };
}
