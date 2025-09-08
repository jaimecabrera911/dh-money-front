'use client';

import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>;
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
  const baseClasses = 'flex items-center justify-center rounded-[10px] font-bold transition-colors h-16';
  
  const variantClasses = {
    primary: 'bg-[#c1fd35] border border-[#c1fd35] text-black hover:bg-[#b0e830]',
    secondary: 'bg-[#cecece] text-black hover:bg-[#b8b8b8]'
  };

  // Estilos base sin altura fija; la altura la define Tailwind (h-*)
  const baseStyle = {
    width: '360px',
    padding: '0px 19px',
    boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.1)',
    columnGap: '10px',
    fontSize: '16px',
    fontFamily: 'Open Sans, sans-serif',
    letterSpacing: '0',
    ...style
  } as React.CSSProperties;

  // Para páginas con botones de ancho completo, usar padding horizontal y sin altura fija
  const loginStyle = {
    width: '100%',
    padding: '0px 20px',
    fontSize: '16px',
    fontFamily: 'sans-serif'
  } as React.CSSProperties;

  // Determinar si usar estilo de ancho completo basado en el className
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