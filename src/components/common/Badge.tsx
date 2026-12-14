import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'cyan' | 'slate' | 'emerald' | 'amber' | 'purple';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({ children, variant = 'cyan', size = 'md', className = '' }: BadgeProps) {
  const variantStyles = {
    cyan: 'bg-accent/10 text-accent border-accent/20 hover:border-accent/40',
    slate: 'bg-raised text-copy border-line-strong hover:border-line-strong',
    emerald: 'bg-positive/10 text-positive border-positive/20 hover:border-positive/40',
    amber: 'bg-warning/10 text-warning border-warning/20 hover:border-warning/40',
    purple: 'bg-violet/10 text-violet border-violet/20 hover:border-violet/40'
  };

  const sizeStyles = {
    sm: 'text-xs px-2.5 py-0.5',
    md: 'text-xs sm:text-sm px-3 py-1'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono font-medium rounded-full border transition-all duration-200 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
}
