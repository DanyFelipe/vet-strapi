/**
 * Tipos TypeScript compartidos a nivel global
 */

/**
 * Estados comunes de operaciones asíncronas
 */
export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

/**
 * Parámetros de paginación
 */
export interface PaginationParams {
    page: number;
    pageSize: number;
}

/**
 * Metadata de paginación de Strapi
 */
export interface PaginationMeta {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
}

/**
 * Respuesta paginada de Strapi
 */
export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        pagination: PaginationMeta;
    };
}

/**
 * Respuesta estándar de Strapi
 */
export interface StrapiResponse<T> {
    data: T;
    meta?: Record<string, unknown>;
}

/**
 * Atributos de imagen de Strapi
 */
export interface StrapiImage {
    url: string;
    alternativeText?: string;
    caption?: string;
    width?: number;
    height?: number;
    formats?: {
        thumbnail?: { url: string };
        small?: { url: string };
        medium?: { url: string };
        large?: { url: string };
    };
}

/**
 * Tipo genérico para entidades con ID
 */
export interface Entity {
    id: string | number;
}

/**
 * Tipo genérico para entidades con timestamps
 */
export interface Timestamped {
    createdAt: string;
    updatedAt: string;
    publishedAt?: string;
}
