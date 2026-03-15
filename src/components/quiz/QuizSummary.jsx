import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { CheckCircle, Circle, AlertCircle } from 'lucide-react';

export const QuizSummary = ({ questions, answers, onSubmit }) => {
  const total = questions.length;
  const answered = Object.keys(answers).length;
  const unanswered = total - answered;
  
  return (
    <Card className="max-w-3xl mx-auto shadow-xl">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl pt-4">Ringkasan Latihan</CardTitle>
        <p className="text-slate-500 mt-2">Periksa kembali jawaban Anda sebelum mengakhiri sesi tes ini.</p>
      </CardHeader>
      
      <CardContent className="p-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <div className="flex items-center gap-3 bg-green-50 text-green-700 px-6 py-4 rounded-xl shadow-sm border border-green-100 flex-1 justify-center">
            <CheckCircle size={24} className="text-green-500" />
            <div>
              <div className="text-2xl font-bold">{answered}</div>
              <div className="text-sm font-medium">Terjawab</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-amber-50 text-amber-700 px-6 py-4 rounded-xl shadow-sm border border-amber-100 flex-1 justify-center">
            <AlertCircle size={24} className="text-amber-500" />
            <div>
              <div className="text-2xl font-bold">{unanswered}</div>
              <div className="text-sm font-medium">Belum Dijawab</div>
            </div>
          </div>
        </div>
        
        <div className="mb-8">
          <h4 className="font-semibold text-slate-800 mb-4">Detail Nomor Soal:</h4>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {questions.map((q, idx) => {
              const isAnswered = !!answers[q.id];
              return (
                <div 
                  key={q.id}
                  className={`
                    flex items-center justify-center h-10 w-10 text-sm font-medium rounded-lg border-2 transition-colors
                    ${isAnswered 
                      ? "bg-primary-50 border-primary-500 text-primary-700" 
                      : "bg-white border-slate-200 text-slate-400"}
                  `}
                >
                  {idx + 1}
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="flex justify-center border-t border-slate-100 pt-8 mt-4">
          <Button size="lg" onClick={onSubmit} className="w-full sm:w-auto px-12">
            Kumpulkan & Lihat Hasil
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
