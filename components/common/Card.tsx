
import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`bg-gray-900 border border-gray-700 rounded-lg shadow-lg p-6 ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`border-b border-gray-700 pb-4 mb-4 ${className}`}>
      {children}
    </div>
  );
};

export const CardTitle = ({ children, className = '' }: CardProps) => {
    return (
      <h3 className={`text-xl font-bold text-white ${className}`}>{children}</h3>
    );
};

export const CardContent = ({ children, className = '' }: CardProps) => {
    return (
        <div className={`text-gray-300 ${className}`}>
            {children}
        </div>
    );
};
