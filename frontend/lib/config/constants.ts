/**
 * Constantes globales de la aplicación
 */

export const APP_NAME = 'Salud Animal';
export const APP_DESCRIPTION = 'Clínica Veterinaria Profesional';

export const CONTACT = {
    email: 'contacto@saludanimal.com',
    phone: '+57 300 123 4567',
    address: 'Calle 123 #45-67, Bogotá, Colombia',
} as const;

export const SOCIAL_MEDIA = {
    facebook: 'https://facebook.com/saludanimal',
    instagram: 'https://instagram.com/saludanimal',
    twitter: 'https://twitter.com/saludanimal',
} as const;

export const ROUTES = {
    home: '/',
    pets: '/pets',
    services: '/services',
    shop: '/shop',
    login: '/login',
    register: '/register',
    appointments: '/appointment',
} as const;

/**
 * Tiempos de caché en segundos
 */
export const CACHE_TIMES = {
    SHORT: 60,        // 1 minuto
    MEDIUM: 300,      // 5 minutos
    LONG: 3600,       // 1 hora
    DAY: 86400,       // 24 horas
} as const;
