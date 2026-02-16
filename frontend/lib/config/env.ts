// Validación y exportación de variables de entorno
const requiredEnvVars = {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_MEDIA_URL: process.env.NEXT_PUBLIC_MEDIA_URL,
    STRAPI_API_TOKEN: process.env.STRAPI_API_TOKEN,
} as const;

// Validar variables críticas (Publicas) que son esenciales para el funcionamiento básico
const criticalEnvVars = {
    NEXT_PUBLIC_API_URL: requiredEnvVars.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_MEDIA_URL: requiredEnvVars.NEXT_PUBLIC_MEDIA_URL,
} as const;

Object.entries(criticalEnvVars).forEach(([key, value]) => {
    if (!value) {
        throw new Error(`❌ Missing required environment variable: ${key}`);
    }
});

/**
 * Variables de entorno tipadas y validadas
 * @throws {Error} Si falta alguna variable requerida
 */
export const env = {
    api: {
        url: requiredEnvVars.NEXT_PUBLIC_API_URL,
        mediaUrl: requiredEnvVars.NEXT_PUBLIC_MEDIA_URL,
        token: requiredEnvVars.STRAPI_API_TOKEN,
    },
    isDevelopment: process.env.NODE_ENV === 'development',
    isProduction: process.env.NODE_ENV === 'production',
    isTest: process.env.NODE_ENV === 'test',
} as const;
