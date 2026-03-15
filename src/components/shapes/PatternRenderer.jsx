import React from 'react';
import { ShapeRenderer } from './ShapeRenderer';
import { Card } from '../ui/Card';

export const PatternRenderer = ({ shapesSequence, className = "" }) => {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-4 ${className}`}>
      {shapesSequence.map((shapeId, index) => (
        <div key={index} className="flex items-center">
          <Card className="p-4 bg-white border-2 border-slate-100 flex items-center justify-center m-0">
             <ShapeRenderer shape={shapeId} size={80} color="#4f46e5" fill={false} />
          </Card>
          {index < shapesSequence.length - 1 && (
            <div className="w-8 h-1 bg-slate-200 ml-4 rounded-full" />
          )}
        </div>
      ))}
    </div>
  );
};
