import React from 'react';
import { QuizEngine } from '../../components/quiz/QuizEngine';
import { logikaAritmatika } from '../../data/logikaAritmatika';

export const LogikaAritmatika = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 font-sans">
      <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)]">
        <QuizEngine 
          questions={logikaAritmatika} 
          testName="Logika Aritmatika" 
          testId="logika-aritmatika" 
          timeLimit={900} 
        />
      </div>
    </div>
  );
};
