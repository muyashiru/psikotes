import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const ProgressBar = ({ progress = 0, className = '' }) => {
  return (
    <div className={twMerge("w-full h-2.5 bg-slate-200 rounded-full overflow-hidden", className)}>
      <div 
        className="h-full bg-primary-600 transition-all duration-300 ease-out rounded-full"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
};
