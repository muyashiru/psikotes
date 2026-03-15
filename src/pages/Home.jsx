import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ArrowRight, BrainCircuit, Activity, BookOpen, Target, Infinity } from 'lucide-react';

export const Home = () => {
  const features = [
    { icon: <BrainCircuit className="text-indigo-500" size={24} />, title: "Logika Aritmatika", desc: "Latih pola pikir matematis" },
    { icon: <BookOpen className="text-cyan-500" size={24} />, title: "Analogi Verbal", desc: "Perkaya kosakata & padanan kata" },
    { icon: <Target className="text-rose-500" size={24} />, title: "Matematika Dasar", desc: "Pertajam kemampuan hitung" },
    { icon: <Activity className="text-emerald-500" size={24} />, title: "Deret Gambar", desc: "Fokus pada konsentrasi visual" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-primary-600 text-white p-1.5 rounded-lg border-2 border-primary-700 shadow-sm">
                 <Infinity size={22} strokeWidth={2.5} />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800">LatihanPsikotes<span className="text-primary-600">.id</span></span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full text-center relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 font-medium text-sm mb-6 border border-primary-100 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Platform Latihan Psikotes #1
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Latih Otak Anda,<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">
              Raih Karir Impian
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Persiapkan diri Anda untuk menghadapi tes rekrutmen perusahaan dan ujian masuk dengan bank soal psikotes terstruktur dan komprehensif.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/latihan" className="w-full sm:w-auto">
              <Button size="lg" className="w-full text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all gap-2 px-8">
                Mulai Latihan Sekarang <ArrowRight size={20} />
              </Button>
            </Link>
          </div>
        </div>

        {/* Feature grid */}
        <div className="relative z-10 mt-24 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full text-left">
           {features.map((feature, idx) => (
             <div key={idx} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
               <div className="mb-4 bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-100 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
                 {feature.icon}
               </div>
               <h3 className="font-bold text-slate-800 mb-1">{feature.title}</h3>
               <p className="text-sm text-slate-500">{feature.desc}</p>
             </div>
           ))}
        </div>
      </main>
      
      <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-200 bg-white">
        <p>© {new Date().getFullYear()} LatihanPsikotes.id. Dibangun dengan React + Tailwind CSS.</p>
      </footer>
    </div>
  );
};
