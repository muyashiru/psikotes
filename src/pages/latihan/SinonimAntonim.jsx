import React from 'react';
import { QuizEngine } from '../../components/quiz/QuizEngine';
import { sinonimAntonim } from '../../data/sinonimAntonim';

export const SinonimAntonim = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 font-sans">
      <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)]">
        <QuizEngine 
          questions={sinonimAntonim} 
          testName="Sinonim & Antonim" 
          testId="sinonim-antonim" 
          timeLimit={600} 
        />
      </div>
    </div>
  );
};
