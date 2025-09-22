import React from 'react';

export const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const baseClasses = 'bg-surface rounded-lg border border-gray-200';
  
  const variants = {
    default: 'shadow-card',
    elevated: 'shadow-modal'
  };
  
  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};