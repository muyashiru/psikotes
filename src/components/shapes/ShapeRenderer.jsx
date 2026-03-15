import React from 'react';

export const ShapeRenderer = ({ shape = "square", size = 64, color = "currentColor", fill = true, rotation = 0, flipH = false, flipV = false, extraClasses = "" }) => {
  const viewBox = "0 0 100 100";
  
  const getPath = () => {
    switch(shape) {
      case "triangle": return "M50 15 L85 85 L15 85 Z";
      case "rotatedTriangle90": return "M85 50 L15 85 L15 15 Z"; // simplified rotated shapes for specific test data
      case "rotatedTriangle180": return "M50 85 L15 15 L85 15 Z";
      case "rotatedTriangle270": return "M15 50 L85 15 L85 85 Z";
      case "upsideDownTriangle": return "M50 85 L15 15 L85 15 Z";
      case "flippedTriangle": return "M50 15 L85 85 L15 85 Z"; // vertical flip of default is same as it
      case "square": return "M20 20 H80 V80 H20 Z";
      case "emptySquare": return "M10 10 H90 V90 H10 Z"; // different scale
      case "squareCross": return "M20 20 H80 V80 H20 Z M20 20 L80 80 M20 80 L80 20";
      case "circle": return "M50 50 m-35 0 a35 35 0 1 0 70 0 a35 35 0 1 0 -70 0";
      case "circleDot": return "M50 50 m-35 0 a35 35 0 1 0 70 0 a35 35 0 1 0 -70 0 M50 50 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0";
      case "addDot": return "M20 20 H80 V80 H20 Z M30 30 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0";
      case "add2Dots": return "M20 20 H80 V80 H20 Z M30 30 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M70 30 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0";
      case "add3Dots": return "M20 20 H80 V80 H20 Z M30 30 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M70 30 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M30 70 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0";
      case "add4Dots": return "M20 20 H80 V80 H20 Z M30 30 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M70 30 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M30 70 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M70 70 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0";
      case "add5Dots": return "M20 20 H80 V80 H20 Z M30 30 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M70 30 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M30 70 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M70 70 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M50 50 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0";
      case "star": return "M50 10 L61 39 L92 39 L67 58 L77 88 L50 70 L23 88 L33 58 L8 39 L39 39 Z";
      case "diamond": return "M50 10 L90 50 L50 90 L10 50 Z";
      case "hexagon": return "M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z";
      case "start": return "M20 20 H80 V80 H20 Z";
      case "?": return "?"; // special case
      default: return "M20 20 H80 V80 H20 Z"; // default to square
    }
  };

  if (shape === "?") {
    return (
      <div 
        className={`flex items-center justify-center font-bold text-4xl text-slate-400 bg-slate-100 rounded-lg ${extraClasses}`}
        style={{ width: size, height: size }}
      >
        ?
      </div>
    );
  }

  const transformStyle = `
    rotate(${rotation}deg)
    ${flipH ? 'scaleX(-1)' : ''}
    ${flipV ? 'scaleY(-1)' : ''}
  `;

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox={viewBox} 
      className={extraClasses}
      style={{ transform: transformStyle, transformOrigin: 'center' }}
    >
      <path 
        d={getPath()} 
        fill={fill ? color : "none"} 
        stroke={fill ? "none" : color} 
        strokeWidth={fill ? "0" : "4"}
        strokeLinejoin="round"
      />
    </svg>
  );
};
