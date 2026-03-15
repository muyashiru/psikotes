import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculateScore } from '../../utils/scoreCalculator';
import { QuestionCard } from './QuestionCard';
import { QuizSummary } from './QuizSummary';
import { ProgressBar } from '../ui/ProgressBar';
import { Timer } from '../ui/Timer';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { ArrowLeft, ArrowRight, Flag } from 'lucide-react';

export const QuizEngine = ({ questions, testName, testId, timeLimit = 600 }) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showSummary, setShowSummary] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  
  const handleSelect = (optionId) => {
    console.log("QuizEngine handleSelect triggered with:", optionId);
    console.log("Current answers state:", answers);
    console.log("Current question:", currentQuestion);

    // Prevent selecting again if already selected and transitioning
    if (answers[currentQuestion.id] !== undefined) {
      console.log("Option already selected, ignoring click");
      return;
    }
    
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionId }));
    
    // Auto next after slight delay if not last question
    if (currentIndex < questions.length - 1) {
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, 500); // 500ms delay for visual feedback
    } else {
      setTimeout(() => {
        setShowSummary(true);
      }, 500);
    }
  };
  
  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setShowSummary(true);
    }
  };
  
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleTimeUp = () => {
    // Automatically submit when time is up
    handleSubmit();
  };

  const handleSubmit = () => {
    const result = calculateScore(questions, answers);
    // In a real app we might save this to context/API, here we navigate with state
    navigate(`/hasil/${testId}`, { state: { result, testName } });
  };

  if (showSummary) {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={() => setShowSummary(false)} className="gap-2">
            <ArrowLeft size={18} /> Kembali ke Soal
          </Button>
          <Timer initialSeconds={timeLimit} onTimeUp={handleTimeUp} />
        </div>
        <QuizSummary 
          questions={questions} 
          answers={answers} 
          onSubmit={() => setShowModal(true)} 
        />

        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onConfirm={handleSubmit}
          title="Akhiri Latihan?"
          confirmText="Ya, Akhiri"
        >
          <p>Anda yakin ingin mengakhiri sesi latihan {testName}? Waktu yang tersisa akan hangus dan jawaban akan langsung dinilai.</p>
        </Modal>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-300">
      {/* Quiz Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-800">{testName}</h2>
          <p className="text-sm text-slate-500">Soal {currentIndex + 1} dari {questions.length}</p>
        </div>
        <Timer initialSeconds={timeLimit} onTimeUp={handleTimeUp} />
      </div>
      
      <ProgressBar progress={progress} className="mb-8 h-2" />
      
      {/* Quiz Body */}
      <div className="flex-1 transition-all">
        <QuestionCard 
          question={currentQuestion}
          selectedOption={answers[currentQuestion.id]}
          onSelect={handleSelect}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
        />
      </div>
      
      {/* Quiz Footer / Navigation */}
      <div className="flex items-center justify-between mt-8">
        <Button 
          variant="outline" 
          onClick={handlePrev} 
          disabled={currentIndex === 0}
          className="w-32 gap-2"
        >
          <ArrowLeft size={18} /> Prev
        </Button>
        
        <Button 
          variant="primary" 
          onClick={handleNext}
          className="w-32 gap-2"
        >
          {currentIndex === questions.length - 1 ? 'Selesai' : 'Next'} <ArrowRight size={18} />
        </Button>
      </div>
    </div>
  );
};
