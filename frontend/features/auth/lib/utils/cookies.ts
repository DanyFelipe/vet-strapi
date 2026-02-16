export const COOKIE_NAMES = {
    AUTH_TOKEN: 'auth_token',
} as const;

export interface CookieOptions {
    days?: number;
    path?: string;
    sameSite?: 'strict' | 'lax' | 'none';
    secure?: boolean;
}

/**
 * Establece una cookie en el navegador.
 */
export function setCookie(
    name: string,
    value: string,
    options: CookieOptions = {}
): void {
    if (typeof document === 'undefined') return;

    const {
        days = 7,
        path = '/',
        sameSite = 'lax',
        secure = process.env.NODE_ENV === 'production',
    } = options;

    let cookieString = `${name}=${value}; path=${path}; SameSite=${sameSite}`;

    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
        cookieString += `; expires=${date.toUTCString()}`;
    }

    if (secure) {
        cookieString += '; Secure';
    }

    document.cookie = cookieString;
}

/**
 * Obtiene el valor de una cookie.
 */
export function getCookie(name: string): string | undefined {
    if (typeof document === 'undefined') return undefined;

    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);

    if (parts.length === 2) {
        return parts.pop()?.split(';').shift();
    }
    return undefined;
}

/**
 * Elimina una cookie.
 */
export function deleteCookie(name: string, path: string = '/'): void {
    if (typeof document === 'undefined') return;
    document.cookie = `${name}=; path=${path}; expires=Thu, 01 Jan 1970 00:00:00 UTC; SameSite=lax`;
}

/**
 * Verifica si una cookie existe.
 */
export function hasCookie(name: string): boolean {
    return getCookie(name) !== undefined;
}