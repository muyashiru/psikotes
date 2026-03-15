import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { clsx } from 'clsx';

export const Timer = ({ initialSeconds, onTimeUp }) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  
  useEffect(() => {
    if (seconds <= 0) {
      if (onTimeUp) onTimeUp();
      return;
    }
    
    const interval = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);
    
    return () => clearInterval(interval);
  }, [seconds, onTimeUp]);
  
  const formatTime = (totalSeconds) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };
  
  const isUrgent = seconds <= 30 && seconds > 0;
  
  return (
    <div className={clsx(
      "flex items-center gap-2 font-mono text-lg font-bold px-4 py-2 rounded-lg border-2",
      isUrgent ? "text-red-600 border-red-200 bg-red-50 animate-pulse" : "text-slate-700 border-slate-200 bg-white"
    )}>
      <Clock size={20} className={isUrgent ? "text-red-500" : "text-slate-500"} />
      <span>{formatTime(seconds)}</span>
    </div>
  );
};
