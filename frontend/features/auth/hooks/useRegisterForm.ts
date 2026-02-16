'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './useAuth';
import { isValidEmail, isValidPassword } from '@/lib/utils/validators';

export function useRegisterForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [validationErrors, setValidationErrors] = useState<{ [key: string]: boolean }>({});

    const { register, isLoading } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setValidationErrors({});

        const formData = new FormData(e.currentTarget);
        const username = formData.get('username') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        const confirmPassword = formData.get('confirmPassword') as string;

        // 1. VALIDACIÓN LOCAL (Fail-Fast)
        const newErrors: { [key: string]: boolean } = {};

        if (!isValidEmail(email)) newErrors.email = true;
        if (!isValidPassword(password)) newErrors.password = true;
        if (password !== confirmPassword) {
            newErrors.confirmPassword = true;
        }

        if (Object.keys(newErrors).length > 0) {
            setValidationErrors(newErrors);
            return;
        }

        try {
            // 2. ENVÍO AL BACKEND
            await register({ username, email, password });
            router.refresh();
        } catch (err: any) {
            setError(err.message || 'Error al crear la cuenta');

            // Si el error menciona 'email' o 'username' (común en Strapi), resaltamos el campo
            const msg = (err.message || '').toLowerCase();
            const remoteErrors: { [key: string]: boolean } = {};

            if (msg.includes('email')) remoteErrors.email = true;
            if (msg.includes('username')) remoteErrors.username = true;

            if (Object.keys(remoteErrors).length > 0) {
                setValidationErrors(remoteErrors);
            }
        }
    };

    const togglePassword = () => setShowPassword(!showPassword);
    const toggleConfirmPassword = () => setShowConfirmPassword(!showConfirmPassword);

    return {
        showPassword,
        showConfirmPassword,
        error,
        validationErrors,
        isLoading,
        handleSubmit,
        togglePassword,
        toggleConfirmPassword
    };
}
