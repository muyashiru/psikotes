import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Hasil } from './pages/Hasil';
import { LogikaAritmatika } from './pages/latihan/LogikaAritmatika';
import { SinonimAntonim } from './pages/latihan/SinonimAntonim';
import { PadananKata } from './pages/latihan/PadananKata';
import { PasanganGambar } from './pages/latihan/PasanganGambar';
import { MatematikaDasar } from './pages/latihan/MatematikaDasar';
import { DeretGambar } from './pages/latihan/DeretGambar';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/latihan" element={<Menu />} />
      <Route path="/latihan/logika-aritmatika" element={<LogikaAritmatika />} />
      <Route path="/latihan/sinonim-antonim" element={<SinonimAntonim />} />
      <Route path="/latihan/padanan-kata" element={<PadananKata />} />
      <Route path="/latihan/pasangan-gambar" element={<PasanganGambar />} />
      <Route path="/latihan/matematika-dasar" element={<MatematikaDasar />} />
      <Route path="/latihan/deret-gambar" element={<DeretGambar />} />
      <Route path="/hasil/:testId" element={<Hasil />} />
    </Routes>
  );
}
