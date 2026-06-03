import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'gold' | 'success' | 'danger' | 'neutral';
  glow?: boolean;
  className?: string;
}

export function Badge({ children, variant = 'neutral', glow = false, className = '' }: BadgeProps) {
  const variantStyles = {
    primary: 'bg-primary/20 text-primary border-primary/30',
    secondary: 'bg-secondary/20 text-secondary border-secondary/30',
    gold: 'bg-accent/20 text-accent border-accent/30',
    success: 'bg-green-500/20 text-green-400 border-green-500/30',
    danger: 'bg-destructive/20 text-destructive border-destructive/30',
    neutral: 'bg-muted/50 text-muted-foreground border-muted',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${variantStyles[variant]} ${className}`}
      style={glow ? { boxShadow: `0 0 20px ${variant === 'primary' ? '#00FF41' : variant === 'secondary' ? '#00D9FF' : '#FFD700'}33` } : {}}
    >
      {children}
    </span>
  );
}
