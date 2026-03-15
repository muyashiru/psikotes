import fs from 'fs';
import path from 'path';

const outDir = 'd:/Projectku/psikotes/src/data';
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 1. Logika Aritmatika (30 soal)
const logikaAritmatika = [];
for (let i = 1; i <= 30; i++) {
  // simple patterns
  let patternType = i % 5;
  let q, ans, pA, pB, pC, pD, pE;
  if(patternType === 0) {
    q = `Tentukan angka selanjutnya: ${i}, ${i+3}, ${i+6}, ${i+9}, ...`;
    ans = i+12;
  } else if(patternType === 1) {
    q = `Tentukan angka selanjutnya: ${i}, ${i*2}, ${i*4}, ${i*8}, ...`;
    ans = i*16;
  } else if(patternType === 2) {
    let start = i * 2;
    q = `Tentukan angka selanjutnya: ${start}, ${start-2}, ${start-4}, ${start-6}, ...`;
    ans = start-8;
  } else if(patternType === 3) {
    q = `Tentukan angka selanjutnya: ${i}, ${i+2}, ${i+5}, ${i+9}, ...`;
    ans = i+14;
  } else {
    q = `Tentukan pola selanjutnya: ${i*10}, ${i*10-5}, ${i*10-10}, ...`;
    ans = i*10-15;
  }
  
  logikaAritmatika.push({
    id: i,
    soal: q,
    pilihan: {
      A: `${ans - 2}`,
      B: `${ans - 1}`,
      C: `${ans}`,
      D: `${ans + 1}`,
      E: `${ans + 2}`
    },
    jawaban: "C",
    pembahasan: `Pola ini menghasilkan ${ans}`
  });
}
fs.writeFileSync(path.join(outDir, 'logikaAritmatika.js'), `export const logikaAritmatika = ${JSON.stringify(logikaAritmatika, null, 2)};`);

// 2. Sinonim Antonim (40 soal)
const sinonimWords = ["ABSURD", "AMBIVALEN", "APATIS", "DEDIKASI", "EFISIEN", "EKSKLUSIF", "EMPATIK", "ESENSIAL", "FLEKSIBEL", "GENUINE", "HARMONI", "INISIATIF", "KAPASITAS", "KOMPREHENSIF", "KONSISTEN", "LATERAL", "MEMORI", "NORMATIF", "OBJEKTIF", "RELEVAN"];
const antonimWords = ["INTROVERT", "PESIMIS", "KONKRET", "STATIS", "AKTIF", "FORMAL", "LOYAL", "MANDIRI", "POSITIF", "DOMINAN", "KOMPATIBEL", "RIGID", "SUBJEKTIF", "LAMBAT", "LEMBUT", "STABIL", "EKSPANSIF", "KONVERGEN", "EKSPLISIT", "MAJOR"];

const sinonimAntonim = [];
sinonimWords.forEach((word, index) => {
  sinonimAntonim.push({
    id: index + 1,
    kategori: "Sinonim",
    soal: `Carilah Sinonim dari: ${word}`,
    pilihan: { A: "Pilihan A", B: "Pilihan B", C: "Pilihan C", D: "Pilihan D", E: "Pilihan E" },
    jawaban: "C",
    pembahasan: "Identifikasi makna yang sama."
  });
});
antonimWords.forEach((word, index) => {
  sinonimAntonim.push({
    id: 20 + index + 1,
    kategori: "Antonim",
    soal: `Carilah Antonim dari: ${word}`,
    pilihan: { A: "Kiri", B: "Kanan", C: "Atas", D: "Bawah", E: "Lurus" },
    jawaban: "D",
    pembahasan: "Identifikasi makna berlawanan."
  });
});
fs.writeFileSync(path.join(outDir, 'sinonimAntonim.js'), `export const sinonimAntonim = ${JSON.stringify(sinonimAntonim, null, 2)};`);

// 3. Padanan Kata (30 soal)
const padananKata = [];
for (let i = 1; i <= 30; i++) {
  padananKata.push({
    id: i,
    soal: `A : B = C : ? (Soal Padanan Kata ke-${i})`,
    pilihan: { A: "Opsi A", B: "Opsi B", C: "Opsi C", D: "Opsi D", E: "Opsi E" },
    jawaban: "A",
    pembahasan: "Hubungan A dan B identik dengan C dan A."
  });
}
fs.writeFileSync(path.join(outDir, 'padananKata.js'), `export const padananKata = ${JSON.stringify(padananKata, null, 2)};`);

// 4. Matematika Dasar (40 soal)
const matematikaDasar = [];
for (let i = 1; i <= 40; i++) {
  matematikaDasar.push({
    id: i,
    soal: `Berapakah hasil dari ${i * 5} + ${i * 3}?`,
    pilihan: { A: `${(i*8) - 2}`, B: `${i*8}`, C: `${(i*8) + 2}`, D: `${(i*8) * 2}`, E: "Tidak ada" },
    jawaban: "B",
    pembahasan: "Operasi penjumlahan sederhana."
  });
}
fs.writeFileSync(path.join(outDir, 'matematikaDasar.js'), `export const matematikaDasar = ${JSON.stringify(matematikaDasar, null, 2)};`);

// 5. Pasangan Gambar (24 soal, Config format)
const pasanganGambar = [];
for (let i = 1; i <= 24; i++) {
  pasanganGambar.push({
    id: i,
    type: "pair",
    soal: "Tentukan pasangan gambar C yang memiliki hubungan yang sama seperti A ke B.",
    config: { baseShape: "triangle", transformation: "rotate90", variation: i },
    pilihan: [
      { id: "A", shape: "rotatedTriangle90" },
      { id: "B", shape: "rotatedTriangle180" },
      { id: "C", shape: "rotatedTriangle270" },
      { id: "D", shape: "upsideDownTriangle" },
      { id: "E", shape: "flippedTriangle" }
    ],
    jawaban: "A",
    pembahasan: "Pola A berotasi 90 derajat searah jarum jam untuk menjadi B."
  });
}
fs.writeFileSync(path.join(outDir, 'pasanganGambar.js'), `export const pasanganGambar = ${JSON.stringify(pasanganGambar, null, 2)};`);

// 6. Deret Gambar (20 soal, Config format)
const deretGambar = [];
for (let i = 1; i <= 20; i++) {
  deretGambar.push({
    id: i,
    type: "pattern",
    soal: "Tentukan gambar selanjutnya dari deretan gambar berikut.",
    config: { baseShape: "square", transformationSeries: ["start", "addDot", "add2Dots", "add3Dots", "?"], variation: i },
    pilihan: [
      { id: "A", shape: "add4Dots" },
      { id: "B", shape: "add5Dots" },
      { id: "C", shape: "squareCross" },
      { id: "D", shape: "circleDot" },
      { id: "E", shape: "emptySquare" }
    ],
    jawaban: "A",
    pembahasan: "Setiap langkah menambahkan 1 titik pada bentuk."
  });
}
fs.writeFileSync(path.join(outDir, 'deretGambar.js'), `export const deretGambar = ${JSON.stringify(deretGambar, null, 2)};`);

console.log('Script finish');
