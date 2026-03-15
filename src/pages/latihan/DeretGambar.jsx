import React from 'react';
import { QuizEngine } from '../../components/quiz/QuizEngine';
import { deretGambar } from '../../data/deretGambar';

export const DeretGambar = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 font-sans">
      <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)]">
        <QuizEngine 
          questions={deretGambar} 
          testName="Deret Gambar" 
          testId="deret-gambar" 
          timeLimit={900} 
        />
      </div>
    </div>
  );
};
