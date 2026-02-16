export interface JWTPayload {
    id: number;
    username?: string;
    email?: string;
    iat?: number;
    exp?: number;
}

/**
 * Decodifica un JWT sin verificar la firma.
 * Solo para uso en el cliente - nunca confíes en esto en el servidor.
 */
export function decodeJWT(token: string): JWTPayload | null {
    try {
        const base64Url = token.split('.')[1];
        if (!base64Url) return null;

        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error('Error al decodificar JWT:', error);
        return null;
    }
}

/**
 * Verifica si un token JWT ha expirado.
 */
export function isTokenExpired(token: string): boolean {
    const payload = decodeJWT(token);
    if (!payload?.exp) return true;

    // exp viene en segundos, Date.now() en milisegundos
    const expirationTime = payload.exp * 1000;
    const currentTime = Date.now();
    
    return currentTime >= expirationTime;
}

/**
 * Obtiene el tiempo restante hasta la expiración en milisegundos.
 * Retorna 0 si ya expiró.
 */
export function getTokenTimeRemaining(token: string): number {
    const payload = decodeJWT(token);
    if (!payload?.exp) return 0;

    const expirationTime = payload.exp * 1000;
    const currentTime = Date.now();
    const remaining = expirationTime - currentTime;

    return remaining > 0 ? remaining : 0;
}

/**
 * Extrae el user ID del token JWT.
 */
export function getUserIdFromToken(token: string): number | null {
    const payload = decodeJWT(token);
    return payload?.id ?? null;
}