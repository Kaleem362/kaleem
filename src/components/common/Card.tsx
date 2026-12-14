import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export function Card({
  children,
  className = '',
  hoverEffect = true,
  glow = false,
  onClick
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`relative rounded-2xl bg-surface border border-line backdrop-blur-md p-6 transition-all duration-300 ${
        hoverEffect ? 'hover:border-line-strong hover:bg-surface hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/20' : ''
      } ${glow ? 'shadow-lg shadow-accent/5 border-accent/20' : ''} ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
