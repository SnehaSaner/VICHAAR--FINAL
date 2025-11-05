
import React from 'react';

export const Spinner = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
    const sizeClasses = {
        sm: 'h-6 w-6',
        md: 'h-12 w-12',
        lg: 'h-24 w-24'
    };
    return (
        <div className="flex justify-center items-center p-8">
             <div className={`${sizeClasses[size]} border-4 border-gray-600 border-t-cyan-500 rounded-full animate-spin`}></div>
        </div>
    );
};
