import fs from 'fs';
import path from 'path';

const tests = [
  { id: 'logika-aritmatika', name: 'LogikaAritmatika', title: 'Logika Aritmatika', dataFile: 'logikaAritmatika', dataExport: 'logikaAritmatika', timeLimit: 900 },
  { id: 'sinonim-antonim', name: 'SinonimAntonim', title: 'Sinonim & Antonim', dataFile: 'sinonimAntonim', dataExport: 'sinonimAntonim', timeLimit: 600 },
  { id: 'padanan-kata', name: 'PadananKata', title: 'Padanan Kata', dataFile: 'padananKata', dataExport: 'padananKata', timeLimit: 600 },
  { id: 'pasangan-gambar', name: 'PasanganGambar', title: 'Pasangan Gambar', dataFile: 'pasanganGambar', dataExport: 'pasanganGambar', timeLimit: 720 },
  { id: 'matematika-dasar', name: 'MatematikaDasar', title: 'Matematika Dasar', dataFile: 'matematikaDasar', dataExport: 'matematikaDasar', timeLimit: 1200 },
  { id: 'deret-gambar', name: 'DeretGambar', title: 'Deret Gambar', dataFile: 'deretGambar', dataExport: 'deretGambar', timeLimit: 900 }
];

const outDir = 'd:/Projectku/psikotes/src/pages/latihan';
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

tests.forEach(test => {
  const content = `import React from 'react';
import { QuizEngine } from '../../components/quiz/QuizEngine';
import { ${test.dataExport} } from '../../data/${test.dataFile}';

export const ${test.name} = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 font-sans">
      <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)]">
        <QuizEngine 
          questions={${test.dataExport}} 
          testName="${test.title}" 
          testId="${test.id}" 
          timeLimit={${test.timeLimit}} 
        />
      </div>
    </div>
  );
};
`;
  fs.writeFileSync(path.join(outDir, `${test.name}.jsx`), content);
});

console.log('Latihan pages generated.');
