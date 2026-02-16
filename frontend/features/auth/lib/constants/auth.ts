export const AUTH_CONSTANTS = {
    COOKIE_NAME: 'auth_token',
    STORAGE_KEYS: {
        TOKEN: 'jwt',
        USER: 'user',
    },
    ROUTES: {
        LOGIN: '/login',
        REGISTER: '/register',
        HOME: '/',
        PETS: '/pets',
        APPOINTMENTS: '/appointments',
    },
} as const;

// Rutas públicas (no requieren autenticación)
export const PUBLIC_ROUTES = [
    '/',
    '/login',
    '/register',
] as const;

// Rutas protegidas (requieren autenticación)
export const PROTECTED_ROUTES = [
    '/pets',
    '/appointments',
] as const;

// Rutas de autenticación (redirigen si ya estás autenticado)
export const AUTH_ROUTES = [
    '/login',
    '/register',
] as const;