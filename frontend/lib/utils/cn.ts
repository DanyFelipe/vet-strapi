/**
 * Utility para combinar classNames de manera condicional
 * Útil para componentes con variantes y estados dinámicos
 * 
 * @example
 * cn('base-class', isActive && 'active-class', 'another-class')
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
    return classes.filter(Boolean).join(' ');
}
