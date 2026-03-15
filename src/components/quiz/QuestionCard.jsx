import React from 'react';
import { Card, CardContent } from '../ui/Card';
import { ShapeRenderer } from '../shapes/ShapeRenderer';
import { PatternRenderer } from '../shapes/PatternRenderer';
import { OptionList } from './OptionList';

export const QuestionCard = ({ question, selectedOption, onSelect, questionNumber, totalQuestions }) => {
  const isImagePair = question.type === "pair";
  const isImagePattern = question.type === "pattern";

  return (
    <Card className="w-full mx-auto max-w-4xl shadow-lg border-t-4 border-t-primary-500">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <span className="font-semibold text-slate-500 uppercase tracking-wider text-sm">
          Pertanyaan {questionNumber} dari {totalQuestions}
        </span>
        {question.kategori && (
          <span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full font-medium">
            {question.kategori}
          </span>
        )}
      </div>
      
      <CardContent className="p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-semibold text-slate-800 mb-8 leading-relaxed">
          {question.soal}
        </h3>

        {/* Visual Question Rendering */}
        {isImagePair && (
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-10 bg-slate-50 p-8 rounded-xl border border-slate-100">
            {/* A -> B */}
            <div className="flex gap-4 items-center">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                <ShapeRenderer shape={question.config.baseShape} size={80} color="#1e293b" fill={false} />
              </div>
              <div className="text-2xl font-bold text-slate-400">→</div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                 <ShapeRenderer 
                   shape={question.config.baseShape} 
                   size={80} 
                   rotation={question.config.transformation === 'rotate90' ? 90 : 0}
                   flipH={question.config.transformation === 'flip' ? true : false}
                   color="#1e293b" fill={false} 
                 />
              </div>
            </div>
            
            <div className="hidden md:block w-px h-16 bg-slate-300"></div>
            <div className="md:hidden h-px w-16 bg-slate-300"></div>

            {/* C -> ? */}
            <div className="flex gap-4 items-center">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                 <ShapeRenderer shape="triangle" size={80} color="#1e293b" fill={false} /> {/* Hardcoded source for demo variance */}
              </div>
              <div className="text-2xl font-bold text-slate-400">→</div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 border-dashed border-2 border-primary-300">
                 <ShapeRenderer shape="?" size={80} />
              </div>
            </div>
          </div>
        )}

        {isImagePattern && (
          <div className="mb-10 p-8 bg-slate-50 rounded-xl border border-slate-100 overflow-x-auto">
            <PatternRenderer shapesSequence={question.config.transformationSeries} />
          </div>
        )}

        {/* Options */}
        <OptionList 
          options={question.pilihan} 
          selectedOption={selectedOption} 
          onSelect={onSelect}
          type={question.type || "text"}
        />
      </CardContent>
    </Card>
  );
};
