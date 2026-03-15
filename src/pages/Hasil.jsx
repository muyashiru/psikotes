import React from 'react';
import { useLocation, useNavigate, useParams, Navigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle2, XCircle, RotateCcw, Home, Award } from 'lucide-react';
import { OptionList } from '../components/quiz/OptionList';

export const Hasil = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { testId } = useParams();
  
  if (!state || !state.result) {
    return <Navigate to="/latihan" replace />;
  }
  
  const { result, testName } = state;
  const { percentage, correct, wrong, unanswered, maxScore, interpretation, detailedResults } = result;

  // Determine color theme based on score
  const isGood = percentage >= 75;
  const colorTheme = isGood ? 'text-green-600 bg-green-50' : 'text-amber-600 bg-amber-50';
  const progressColor = isGood ? 'bg-green-500' : 'bg-amber-500';

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Score Card */}
        <Card className="shadow-xl overflow-hidden border-t-8 border-t-indigo-500">
          <CardContent className="p-8 md:p-12 flex flex-col items-center text-center">
            <Award size={64} className="text-indigo-500 mb-6" />
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Hasil: {testName}</h1>
            
            <div className={`my-8 w-48 h-48 rounded-full flex items-center justify-center flex-col border-8 ${isGood ? 'border-green-100' : 'border-amber-100'} shadow-inner`}>
               <span className="text-6xl font-extrabold text-slate-800">{percentage}%</span>
               <span className="text-slate-500 font-medium mt-1">{correct} / {maxScore} Benar</span>
            </div>
            
            <div className={`px-6 py-4 rounded-xl ${colorTheme} font-semibold text-lg mb-8 max-w-xl`}>
              {interpretation}
            </div>
            
            <div className="grid grid-cols-3 gap-4 w-full max-w-lg mb-10">
              <div className="bg-slate-100 p-4 rounded-xl">
                <div className="text-green-600 font-bold text-2xl">{correct}</div>
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Benar</div>
              </div>
              <div className="bg-slate-100 p-4 rounded-xl">
                <div className="text-red-500 font-bold text-2xl">{wrong}</div>
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Salah</div>
              </div>
              <div className="bg-slate-100 p-4 rounded-xl">
                <div className="text-amber-500 font-bold text-2xl">{unanswered}</div>
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Kosong</div>
              </div>
            </div>
            
            <div className="flex gap-4 w-full max-w-md">
              <Button onClick={() => navigate(`/latihan/${testId}`)} className="flex-1 gap-2" variant="outline">
                <RotateCcw size={18} /> Ulangi Tes
              </Button>
              <Button onClick={() => navigate('/latihan')} className="flex-1 gap-2">
                <Home size={18} /> Menu Utama
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Review Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800 px-2">Review Jawaban ({detailedResults.length} Soal)</h2>
          
          {detailedResults.map((item, idx) => {
             const userAns = item.userAnswer;
             const correctAns = item.jawaban;
             const isCorrect = item.isCorrect;
             
             return (
               <Card key={item.id} className={`border-l-4 ${isCorrect ? 'border-l-green-500' : 'border-l-red-500'} overflow-hidden`}>
                 <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex items-center justify-between">
                   <span className="font-semibold text-slate-700">Soal {idx + 1}</span>
                   {isCorrect ? (
                     <span className="flex items-center gap-1 text-green-600 font-medium text-sm"><CheckCircle2 size={16}/> Benar</span>
                   ) : (
                     <span className="flex items-center gap-1 text-red-500 font-medium text-sm"><XCircle size={16}/> {userAns ? 'Salah' : 'Tidak Dijawab'}</span>
                   )}
                 </div>
                 <CardContent className="p-6">
                   <p className="text-lg font-medium text-slate-800 mb-6">{item.soal}</p>
                   
                   <div className="grid gap-3 mb-6">
                     {/* Show options in a simplified list for review */}
                     {Array.isArray(item.pilihan) ? item.pilihan.map(opt => (
                        <div key={opt.id} className={`p-3 rounded-lg flex items-center gap-3 border ${
                          opt.id === correctAns ? 'bg-green-50 border-green-200 text-green-800 font-medium' :
                          opt.id === userAns ? 'bg-red-50 border-red-200 text-red-800' : 'bg-slate-50 border-slate-200 text-slate-500 opacity-60'
                        }`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            opt.id === correctAns ? 'bg-green-500 text-white' :
                            opt.id === userAns ? 'bg-red-500 text-white' : 'bg-slate-200 text-slate-500'
                          }`}>
                            {opt.id}
                          </div>
                          <span>[{opt.id}] {opt.id === correctAns && " (Kunci Jawaban)"} {opt.id === userAns && !isCorrect && " (Jawaban Anda)"}</span>
                        </div>
                     )) : Object.entries(item.pilihan).map(([key, val]) => (
                        <div key={key} className={`p-3 rounded-lg flex items-center gap-3 border ${
                          key === correctAns ? 'bg-green-50 border-green-200 text-green-800 font-medium' :
                          key === userAns ? 'bg-red-50 border-red-200 text-red-800' : 'bg-slate-50 border-slate-200 text-slate-500 opacity-60'
                        }`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            key === correctAns ? 'bg-green-500 text-white' :
                            key === userAns ? 'bg-red-500 text-white' : 'bg-slate-200 text-slate-500'
                          }`}>
                            {key}
                          </div>
                          <span>{val} {key === correctAns && " ✓"} {key === userAns && !isCorrect && " ✗"}</span>
                        </div>
                     ))}
                   </div>

                   <div className="bg-blue-50 text-blue-800 p-4 rounded-lg mt-4 text-sm break-words">
                     <strong>Pembahasan:</strong><br/>
                     {item.pembahasan}
                   </div>
                 </CardContent>
               </Card>
             );
          })}
        </div>
      </div>
    </div>
  );
};
