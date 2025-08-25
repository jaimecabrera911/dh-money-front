'use client';

import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  className = '',
  style = {},
  disabled = false
}: ButtonProps) {
  const baseClasses = 'flex items-center justify-center rounded-[10px] font-bold transition-colors';
  
  const variantClasses = {
    primary: 'bg-[#c1fd35] border border-[#c1fd35] text-black hover:bg-[#b0e830]',
    secondary: 'bg-[#cecece] text-black hover:bg-[#b8b8b8]'
  };

  const baseStyle = {
    width: '360px',
    height: '64px',
    padding: '39px 19px',
    boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.1)',
    columnGap: '10px',
    fontSize: '16px',
    fontFamily: 'Open Sans, sans-serif',
    letterSpacing: '0',
    ...style
  };

  // Para la página de login, usar clases de Tailwind más simples
  const loginStyle = {
    width: '100%',
    height: '64px',
    padding: '16px 20px',
    fontSize: '16px',
    fontFamily: 'sans-serif'
  };

  // Determinar si usar estilo de login o password basado en el className
  const isLoginStyle = className.includes('w-full');
  const finalStyle = isLoginStyle ? { ...loginStyle, ...style } : { ...baseStyle, ...style };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={finalStyle}
    >
      {typeof children === 'string' ? (
        <span className="text-center font-bold flex-grow">
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
}