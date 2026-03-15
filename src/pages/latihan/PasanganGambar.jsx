import React from 'react';
import { QuizEngine } from '../../components/quiz/QuizEngine';
import { pasanganGambar } from '../../data/pasanganGambar';

export const PasanganGambar = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 font-sans">
      <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)]">
        <QuizEngine 
          questions={pasanganGambar} 
          testName="Pasangan Gambar" 
          testId="pasangan-gambar" 
          timeLimit={720} 
        />
      </div>
    </div>
  );
};
