import { ReactNode, ButtonHTMLAttributes } from 'react';

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'gold' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

export function GradientButton({
  children,
  variant = 'primary',
  size = 'md',
  glow = false,
  className = '',
  ...props
}: GradientButtonProps) {
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantStyles = {
    primary: 'bg-primary text-primary-foreground hover:opacity-90',
    secondary: 'bg-secondary text-secondary-foreground hover:opacity-90',
    gold: 'bg-accent text-accent-foreground hover:opacity-90',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground',
  };

  return (
    <button
      className={`relative rounded-lg font-semibold transition-all duration-300 hover:scale-105 overflow-hidden ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      style={
        glow
          ? {
              boxShadow: `0 0 30px ${
                variant === 'primary' ? '#00FF41' : variant === 'secondary' ? '#00D9FF' : '#FFD700'
              }66`,
            }
          : {}
      }
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
