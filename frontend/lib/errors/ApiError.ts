export class ApiError extends Error {
    constructor(
        message: string,
        public statusCode?: number,
        public endpoint?: string,
        public details?: unknown
    ) {
        super(message);
        this.name = 'ApiError';

        // Mantener stack trace para depuración
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, ApiError);
        }
    }

    /**
     * Serializa el error para enviarlo del Server al Client
     */
    private serialize(): string {
        return JSON.stringify({
            message: this.message,
            statusCode: this.statusCode,
            endpoint: this.endpoint,
            details: this.details,
            isApiError: true
        });
    }

    /**
     * Prepara el error para ser lanzado en Server Components/Actions
     */
    toDigest(): Error {
        const errorToThrow = new Error(`API Error: ${this.message}`);
        (errorToThrow as any).digest = this.serialize();
        return errorToThrow;
    }

    /**
     * Fábrica para crear errores desde respuestas de Strapi
     */
    static fromStrapiError(errorData: any, statusCode: number, endpoint: string): ApiError {
        const message = errorData?.error?.message || 'Error desconocido del servidor';
        const details = errorData?.error?.details || errorData?.error;
        return new ApiError(message, statusCode, endpoint, details);
    }

    /**
     * Reconstruye el error en el Cliente desde el digest o Error estándar
     */
    static restore(error: Error & { digest?: string }): ApiError {
        // Intenta restaurar desde el digest (error serializado)
        if ((error as any).digest) {
            try {
                const parsed = JSON.parse((error as any).digest);
                if (parsed.isApiError) {
                    return new ApiError(parsed.message, parsed.statusCode, parsed.endpoint, parsed.details);
                }
            } catch {
                // Si falla el parseo, continuamos al manejo estándar
            }
        }

        // Si ya es instancia de ApiError, retornar tal cual
        if (error instanceof ApiError) return error;

        // Manejo de errores de red nativos (fetch)
        if (error.message === "fetch failed" || error.message.includes("ECONNREFUSED")) {
            return new ApiError(
                "No se pudo conectar con el servidor. Verifica tu conexión.",
                503
            );
        }

        // Fallback genérico
        const message = error.message && error.message !== "Error" ? error.message : "Ha ocurrido un error inesperado";
        return new ApiError(message, 500);
    }

    // --- Helpers de UI ---

    getUserTitle(): string {
        switch (this.statusCode) {
            case 404: return '¡Ups! Parece que nos hemos perdido.';
            case 503: return 'Servicio no disponible';
            case 500: return '¡Ups! Algo salió mal.';
            case 403: return 'Acceso denegado';
            case 401: return 'Sesión expirada';
            default: return '¡Ups! Algo salió mal.';
        }
    }

    getUserMessage(): string {
        // Mensajes técnicos conocidos que queremos ocultar al usuario
        const technicalMessages = ["fetch failed", "Failed to fetch", "Network request failed"];
        if (technicalMessages.some(msg => this.message.includes(msg))) {
            return 'No hemos podido conectar con el servidor. Por favor, verifica tu conexión a internet o intenta más tarde.';
        }

        switch (this.statusCode) {
            case 400: return 'La solicitud enviada no es válida. Por favor, verifica los datos e intenta nuevamente.';
            case 401: return 'No tienes autorización para ver esta página. Por favor, inicia sesión.';
            case 403: return 'No tienes permisos suficientes para realizar esta acción o ver este contenido.';
            case 404: return 'La página que buscas no existe o ha sido movida a otro lugar. ¡No te preocupes! Nuestros expertos rastreadores están tras la pista.';
            case 500: return 'Ha ocurrido un error inesperado al intentar conectar con nuestros servicios. Por favor, intenta de nuevo más tarde.';
            case 503: return 'Estamos realizando tareas de mantenimiento o el servidor está sobrecargado. Por favor, intenta más tarde.';
            default:
                return this.message && this.message !== "Error"
                    ? this.message
                    : 'Ha ocurrido un error inesperado al intentar procesar tu solicitud.';
        }
    }
}
