import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardContent, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ArrowLeft, BrainCircuit, Activity, BookOpen, Target, ImageIcon, PlusSquare } from 'lucide-react';

export const Menu = () => {
  const navigate = useNavigate();
  
  const modules = [
    { 
      id: "logika-aritmatika", 
      title: "Logika Aritmatika", 
      icon: <BrainCircuit size={32} className="text-indigo-500" />,
      desc: "Melatih kemampuan pola angka dan logika urutan",
      color: "bg-indigo-50",
      border: "border-indigo-100"
    },
    { 
      id: "sinonim-antonim", 
      title: "Sinonim & Antonim", 
      icon: <BookOpen size={32} className="text-cyan-500" />,
      desc: "Perkaya kosakata dan kemampuan analogi verbal",
      color: "bg-cyan-50",
      border: "border-cyan-100"
    },
    { 
      id: "padanan-kata", 
      title: "Padanan Kata", 
      icon: <Target size={32} className="text-rose-500" />,
      desc: "Temukan hubungan makna dan analogi antar kata",
      color: "bg-rose-50",
      border: "border-rose-100"
    },
    { 
      id: "pasangan-gambar", 
      title: "Pasangan Gambar", 
      icon: <ImageIcon size={32} className="text-emerald-500" />,
      desc: "Cocokkan pasangan gambar yang sesuai aturannya",
      color: "bg-emerald-50",
      border: "border-emerald-100"
    },
    { 
      id: "matematika-dasar", 
      title: "Matematika Dasar", 
      icon: <PlusSquare size={32} className="text-amber-500" />,
      desc: "Latih operasi hitung dan penyelesaian soal",
      color: "bg-amber-50",
      border: "border-amber-100"
    },
    { 
      id: "deret-gambar", 
      title: "Deret Gambar", 
      icon: <Activity size={32} className="text-purple-500" />,
      desc: "Temukan pola kelanjutan dalam deretan visual",
      color: "bg-purple-50",
      border: "border-purple-100"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" className="h-10 w-10 p-0 rounded-full" onClick={() => navigate('/')}>
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Pilih Modul Latihan</h1>
            <p className="text-slate-500">Pilih salah satu modul di bawah ini untuk mulai berlatih</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod) => (
            <Card 
              key={mod.id} 
              hover 
              onClick={() => navigate(`/latihan/${mod.id}`)}
              className="flex flex-col h-full border-2 border-transparent hover:border-primary-100 group"
            >
              <CardHeader className={`pb-4 ${mod.color} rounded-t-xl mb-4`}>
                <div className="bg-white w-16 h-16 rounded-2xl shadow-sm flex items-center justify-center mb-4">
                  {mod.icon}
                </div>
                <CardTitle>{mod.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <p className="text-slate-600 mb-6 flex-1">
                  {mod.desc}
                </p>
                <div className="flex justify-between items-center text-primary-600 font-medium group-hover:underline">
                  <span>Mulai Tes</span>
                  <ArrowLeft size={16} className="rotate-180" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
