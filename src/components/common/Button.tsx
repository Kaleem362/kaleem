import type { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  target?: string;
  rel?: string;
  icon?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  icon,
  iconRight,
  className = '',
  ...props
}: ButtonProps) {
  const variantStyles = {
    primary: 'button-primary',
    secondary: 'button-secondary',
    outline: 'button-outline',
    ghost: 'button-ghost'
  };

  const sizeStyles = {
    sm: 'button-sm',
    md: 'button-md',
    lg: 'button-lg'
  };

  const fullClasses = `ui-button ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;
  const content = (
    <>
      {icon && <span className="button-start-icon" aria-hidden="true">{icon}</span>}
      <span className="button-label">{children}</span>
      {iconRight && (
        <span className="button-end-icon" aria-hidden="true">
          <span>{iconRight}</span>
          <span>{iconRight}</span>
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel ?? (target === '_blank' ? 'noreferrer' : undefined)} className={fullClasses}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={fullClasses} {...props}>
      {content}
    </button>
  );
}
