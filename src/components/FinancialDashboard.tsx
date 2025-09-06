'use client'

import React from 'react';

interface ViewportContainerProps {
  children?: React.ReactNode;
  width?: string | number;
  height?: string | number;
  className?: string;
  onClick?: () => void;
}

const ViewportContainer: React.FC<ViewportContainerProps> = ({
  children,
  width = '100%',
  height = '200px',
  className = '',
  onClick
}) => {
  const containerStyle = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  return (
    <div
      className={`
        bg-zinc-800 
        rounded-lg 
        flex items-center justify-center
        ${onClick ? 'cursor-pointer hover:bg-zinc-700 transition-colors' : ''}
        ${className}
      `}
      style={containerStyle}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default ViewportContainer;
