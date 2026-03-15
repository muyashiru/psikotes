import React from 'react';
import { ShapeRenderer } from '../shapes/ShapeRenderer';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const OptionList = ({ options, selectedOption, onSelect, type = "text" }) => {
  const isImage = type === "pair" || type === "pattern";

  // If options is an object like {A: "...", B: "..."}
  const normalizedOptions = Array.isArray(options) 
    ? options 
    : Object.entries(options).map(([key, val]) => ({ id: key, text: val }));

  return (
    <div className={twMerge(
      "grid gap-3 w-full",
      isImage ? "grid-cols-2 sm:grid-cols-4 md:grid-cols-5" : "grid-cols-1"
    )}>
      {normalizedOptions.map((opt) => {
        const isSelected = selectedOption === opt.id;
        
        return (
          <button
            key={opt.id}
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onSelect(opt.id);
            }}
            className={twMerge(
              "relative flex items-center transition-all duration-200 border-2 rounded-xl text-left bg-white overflow-hidden group",
              isImage ? "flex-col p-4 justify-center aspect-square" : "p-4",
              isSelected 
                ? "border-primary-500 bg-primary-50 shadow-md transform scale-[1.02]" 
                : "border-slate-200 hover:border-primary-300 hover:bg-slate-50 hover:shadow-sm"
            )}
          >
            {/* The option label letter (A, B, C...) */}
            <div className={twMerge(
              "flex items-center justify-center font-bold rounded-full border-2",
              isImage ? "absolute top-2 left-2 w-6 h-6 text-xs" : "w-8 h-8 mr-4 text-sm shrink-0",
              isSelected 
                ? "border-primary-500 bg-primary-500 text-white" 
                : "border-slate-300 text-slate-500 group-hover:border-primary-300 group-hover:text-primary-600"
            )}>
              {opt.id}
            </div>

            {/* The option content */}
            <div className={twMerge(
              "flex-1 font-medium text-slate-700 pointer-events-none",
              isImage ? "flex items-center justify-center w-full h-full pt-4" : ""
            )}>
              {isImage ? (
                <ShapeRenderer shape={opt.shape} size={64} color="#334155" fill={false} />
              ) : (
                opt.text
              )}
            </div>
            
            {/* Selected indicator */}
            {isSelected && !isImage && (
              <div className="absolute right-4 w-3 h-3 bg-primary-500 rounded-full animate-in zoom-in pointer-events-none" />
            )}
          </button>
        );
      })}
    </div>
  );
};
