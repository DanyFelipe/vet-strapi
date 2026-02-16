'use client';

import { useRegisterForm } from '../hooks/useRegisterForm';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/Button';

export default function RegisterForm() {
    const {
        showPassword,
        showConfirmPassword,
        error,
        validationErrors,
        isLoading,
        handleSubmit,
        togglePassword,
        toggleConfirmPassword
    } = useRegisterForm();

    return (
        <div className="font-sans flex w-full bg-white min-h-[600px]">
            {/* Left Column - Decorative */}
            <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gray-200">
                    <Image
                        src="/img-cover-register.avif"
                        alt="Fondo Veterinaria"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                </div>

                <div className="relative z-10 w-full max-w-sm px-8">
                    <div className="absolute -top-32 left-8 flex items-center gap-2">
                        <span className="inline-block h-3 w-3 rotate-45 rounded-sm bg-primary" />
                        <span className="text-lg font-semibold text-white">Salud Animal</span>
                    </div>

                    <div className="mb-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-xl">
                        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C10.9 2 10 2.9 10 4s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 3C4.9 5 4 5.9 4 7s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-9.5 7C7.6 12 6 13.6 6 15.5c0 2.5 4.5 6.5 6 6.5s6-4 6-6.5c0-1.9-1.6-3.5-3.5-3.5-1.2 0-2.3.6-3 1.5-.7-.9-1.8-1.5-3-1.5z" />
                        </svg>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-4xl font-bold text-white leading-tight drop-shadow-md">
                            Únete a <br />
                            <span>Salud Animal</span>
                        </h2>
                        <p className="text-white/90 text-lg leading-relaxed font-medium">
                            Crea una cuenta para gestionar las citas de tus mascotas y acceder a contenido exclusivo.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Column - Form */}
            <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-between">
                <div className="max-w-md mx-auto w-full">
                    <div className="mb-6">
                        <h2 className="text-3xl font-bold text-heading">Crea tu cuenta</h2>
                        <p className="text-foreground/60 mt-2">Completa tus datos para empezar.</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-xl">
                            <p className="font-medium">{error}</p>
                        </div>
                    )}

                    {/* Tabs */}
                    <div className="flex border-b border-gray-100 mb-6">
                        <Link
                            href="/login"
                            replace={true}
                            className="pb-4 px-2 text-sm font-semibold text-foreground/40 hover:text-foreground/60 transition-colors"
                        >
                            Iniciar Sesión
                        </Link>
                        <Link
                            href="/register"
                            replace={true}
                            className="pb-4 px-8 text-sm font-semibold border-b-2 border-primary text-primary"
                        >
                            Crear Cuenta
                        </Link>
                    </div>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1">Nombre de usuario</label>
                            <input
                                name="username"
                                type="text"
                                required
                                placeholder="Tu nombre representativo"
                                className={`w-full px-4 py-2.5 bg-bg-soft border rounded-xl outline-none focus:ring-2 transition-all ${validationErrors.username ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-100 focus:ring-primary/20 focus:border-primary'}`}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1">Correo electrónico</label>
                            <input
                                name="email"
                                type="email"
                                required
                                placeholder="ejemplo@correo.com"
                                className={`w-full px-4 py-2.5 bg-bg-soft border rounded-xl outline-none focus:ring-2 transition-all ${validationErrors.email ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-100 focus:ring-primary/20 focus:border-primary'}`}
                            />
                            {validationErrors.email && !error && <p className="text-red-500 text-xs mt-1 font-medium">Por favor, ingrese un email válido</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1">Contraseña</label>
                            <div className="relative">
                                <input
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    placeholder="••••••••"
                                    className={`w-full px-4 py-2.5 bg-bg-soft border rounded-xl outline-none focus:ring-2 transition-all ${validationErrors.password ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-100 focus:ring-primary/20 focus:border-primary'}`}
                                />
                                <button
                                    type="button"
                                    onClick={togglePassword}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/60 transition-colors"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        {showPassword ? (
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                                        ) : (
                                            <>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </>
                                        )}
                                    </svg>
                                </button>
                            </div>
                            {validationErrors.password && <p className="text-red-500 text-xs mt-1 font-medium">Mínimo 8 caracteres y al menos un número</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1">Confirmar contraseña</label>
                            <div className="relative">
                                <input
                                    name="confirmPassword"
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    required
                                    placeholder="••••••••"
                                    className={`w-full px-4 py-2.5 bg-bg-soft border rounded-xl outline-none focus:ring-2 transition-all ${validationErrors.confirmPassword ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-100 focus:ring-primary/20 focus:border-primary'}`}
                                />
                                <button
                                    type="button"
                                    onClick={toggleConfirmPassword}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/60 transition-colors"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        {showConfirmPassword ? (
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                                        ) : (
                                            <>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </>
                                        )}
                                    </svg>
                                </button>
                            </div>
                            {validationErrors.confirmPassword && <p className="text-red-500 text-xs mt-1 font-medium">Las contraseñas no coinciden</p>}
                        </div>

                        <Button
                            type="submit"
                            isLoading={isLoading}
                            className="w-full py-4 shadow-lg shadow-primary/20"
                        >
                            {isLoading ? 'Registrando...' : 'Registrarse'}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
