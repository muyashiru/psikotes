import React from 'react';
import { QuizEngine } from '../../components/quiz/QuizEngine';
import { padananKata } from '../../data/padananKata';

export const PadananKata = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 font-sans">
      <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)]">
        <QuizEngine 
          questions={padananKata} 
          testName="Padanan Kata" 
          testId="padanan-kata" 
          timeLimit={600} 
        />
      </div>
    </div>
  );
};
