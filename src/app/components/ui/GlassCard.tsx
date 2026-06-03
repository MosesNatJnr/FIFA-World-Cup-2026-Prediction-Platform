import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export function GlassCard({ children, className = '', hover = false, gradient = false }: GlassCardProps) {
  return (
    <div
      className={`relative rounded-xl border border-white/10 overflow-hidden ${
        hover ? 'transition-all duration-300 hover:scale-105 hover:border-primary/50' : ''
      } ${className}`}
      style={{
        background: gradient
          ? 'linear-gradient(135deg, rgba(26, 26, 26, 0.8) 0%, rgba(26, 26, 26, 0.6) 100%)'
          : 'rgba(26, 26, 26, 0.7)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {gradient && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
