import React from 'react';
import { Loader2, LucideIcon } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  icon?: LucideIcon;
  iconOnly?: boolean;
  children?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-foreground hover:bg-primary-hover',
  secondary: 'border border-primary/20 bg-primary/5 text-foreground hover:bg-primary/10',
  ghost: 'text-foreground hover:text-primary',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-8 py-3 text-lg',
};

const iconOnlySizeStyles: Record<ButtonSize, string> = {
  sm: 'p-1.5',
  md: 'p-2',
  lg: 'p-3',
};

const iconSizeStyles: Record<ButtonSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
};

export default function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon: Icon,
  iconOnly = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const iconSize = iconSizeStyles[size];

  return (
    <button
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-md font-semibold transition-all cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantStyles[variant]}
        ${iconOnly ? iconOnlySizeStyles[size] : sizeStyles[size]}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 size={iconSize} className="animate-spin" />
          {!iconOnly && <span>Cargando...</span>}
        </>
      ) : (
        <>
          {Icon && <Icon size={iconSize} />}
          {!iconOnly && children}
        </>
      )}
    </button>
  );
}