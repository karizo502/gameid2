import React from 'react';

interface MagicCardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const MagicCard: React.FC<MagicCardProps> = ({ children, title, className = '', style }) => {
  return (
    <div className={`glass-panel ${className}`} style={{ padding: '20px', marginBottom: '16px', position: 'relative', overflow: 'hidden', ...style }}>
      {title && (
        <div style={{ borderBottom: '1px solid rgba(212, 175, 55, 0.3)', paddingBottom: '10px', marginBottom: '15px' }}>
          <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{title}</h3>
        </div>
      )}
      <div className="card-content">
        {children}
      </div>
      {/* Ornate corner decor mockups */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '20px', height: '20px', borderTop: '2px solid var(--color-gold)', borderLeft: '2px solid var(--color-gold)', opacity: 0.5 }}></div>
      <div style={{ position: 'absolute', bottom: 0, right: 0, width: '20px', height: '20px', borderBottom: '2px solid var(--color-gold)', borderRight: '2px solid var(--color-gold)', opacity: 0.5 }}></div>
    </div>
  );
};

interface GoldButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  fullWidth?: boolean;
}

export const GoldButton: React.FC<GoldButtonProps> = ({ children, variant = 'primary', fullWidth, ...props }) => {
  return (
    <button 
      className={variant === 'primary' ? 'btn-primary' : ''}
      style={{
        width: fullWidth ? '100%' : 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        ...(variant === 'outline' ? {
          border: '1px solid var(--color-gold)',
          color: 'var(--color-gold)',
          padding: '10px 20px',
          borderRadius: 'var(--radius-sm)'
        } : {})
      }}
      {...props}
    >
      {children}
    </button>
  );
};
