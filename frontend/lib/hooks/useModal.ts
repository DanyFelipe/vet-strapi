import { useEffect, useCallback } from 'react';

/**
 * Senior Note:
 * Hook para compartir la LÓGICA de un modal (tecla ESC, bloqueo de scroll)
 * sin forzar una UI genérica. Cada modal puede tener su propio estilo
 * pero compartiendo este comportamiento estándar.
 */
export function useModal(isOpen: boolean, onClose: () => void) {
    const onKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        },
        [onClose]
    );

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', onKeyDown);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onKeyDown]);
}
