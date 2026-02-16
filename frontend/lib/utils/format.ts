/**
 * Utilidades de formateo de datos
 */

/**
 * Formatea una fecha en español
 * @example formatDate(new Date()) // "30 de enero de 2026"
 */
export function formatDate(date: Date | string): string {
    return new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }).format(new Date(date));
}

/**
 * Formatea una fecha con hora
 * @example formatDateTime(new Date()) // "30 de enero de 2026, 14:30"
 */
export function formatDateTime(date: Date | string): string {
    return new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(date));
}

/**
 * Formatea precios en pesos colombianos
 * @example formatPrice(50000) // "$50.000"
 */
export function formatPrice(amount: number, currency: string = 'COP'): string {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency,
    }).format(amount);
}

/**
 * Trunca texto y agrega "..."
 * @example truncate('Texto largo...', 10) // "Texto larg..."
 */
export function truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
}

/**
 * Convierte slug a título legible
 * @example slugToTitle('mi-articulo-genial') // "Mi Articulo Genial"
 */
export function slugToTitle(slug: string): string {
    return slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

/**
 * Capitaliza la primera letra de un string
 * @example capitalize('hola mundo') // "Hola mundo"
 */
export function capitalize(text: string): string {
    if (!text) return text;
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

/**
 * Formatea números grandes con separadores
 * @example formatNumber(1234567) // "1.234.567"
 */
export function formatNumber(num: number): string {
    return new Intl.NumberFormat('es-ES').format(num);
}
