import React, { useState } from 'react';
import { useApp } from '../App';
import { DICTIONARY, MOCK_QUIZ } from '../constants';
import { CheckCircle, XCircle, Trophy, RefreshCw, FileText } from 'lucide-react';

export const ExamCenter: React.FC = () => {
  const { lang } = useApp();
  const t = DICTIONARY[lang];
  const [activeQuiz, setActiveQuiz] = useState<typeof MOCK_QUIZ | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const startQuiz = () => {
    setActiveQuiz(MOCK_QUIZ);
    setCurrentQuestionIdx(0);
    setScore(0);
    setShowResults(false);
    setSelectedOption(null);
  };

  const handleAnswer = (idx: number) => {
    setSelectedOption(idx);
    if (activeQuiz && idx === activeQuiz.questions[currentQuestionIdx].correctIndex) {
      setScore(score + 1);
    }
    
    // Auto advance after short delay
    setTimeout(() => {
      if (activeQuiz && currentQuestionIdx < activeQuiz.questions.length - 1) {
        setCurrentQuestionIdx(currentQuestionIdx + 1);
        setSelectedOption(null);
      } else {
        setShowResults(true);
      }
    }, 1000);
  };

  if (activeQuiz) {
    if (showResults) {
       return (
         <div className="max-w-xl mx-auto mt-10 text-center bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
           <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-600">
             <Trophy size={40} />
           </div>
           <h2 className="text-3xl font-bold text-slate-900 mb-2">Quiz Complete!</h2>
           <p className="text-slate-500 mb-8">You scored {score} out of {activeQuiz.questions.length}</p>
           
           <div className="flex justify-center gap-4">
             <button onClick={() => setActiveQuiz(null)} className="px-6 py-2 border border-slate-200 rounded-lg font-medium text-slate-600">
               Back to Exams
             </button>
             <button onClick={startQuiz} className="px-6 py-2 bg-emerald-600 text-white rounded-lg font-medium flex items-center gap-2">
               <RefreshCw size={18} />
               Try Again
             </button>
           </div>
         </div>
       );
    }

    const question = activeQuiz.questions[currentQuestionIdx];

    return (
      <div className="max-w-2xl mx-auto mt-6">
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
            Question {currentQuestionIdx + 1}/{activeQuiz.questions.length}
          </span>
          <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            Score: {score}
          </span>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 h-1 bg-slate-100 w-full">
            <div 
              className="h-full bg-emerald-500 transition-all duration-300" 
              style={{ width: `${((currentQuestionIdx + 1) / activeQuiz.questions.length) * 100}%` }}
            />
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-6">{question.question}</h3>

          <div className="space-y-3">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                disabled={selectedOption !== null}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between
                  ${selectedOption === null 
                    ? 'border-slate-100 hover:border-emerald-200 hover:bg-emerald-50' 
                    : selectedOption === idx
                      ? idx === question.correctIndex 
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-red-500 bg-red-50 text-red-700'
                      : 'border-slate-100 opacity-50'
                  }
                `}
              >
                <span className="font-medium">{opt}</span>
                {selectedOption !== null && idx === question.correctIndex && <CheckCircle size={20} className="text-emerald-600" />}
                {selectedOption === idx && idx !== question.correctIndex && <XCircle size={20} className="text-red-600" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">{t.exams}</h1>
        <p className="text-slate-500">Practice with model papers and quizzes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Model Paper Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
           <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
             <FileText size={24} />
           </div>
           <h3 className="text-lg font-bold text-slate-900 mb-2">Model Paper 1 (Algebra)</h3>
           <p className="text-sm text-slate-500 mb-6">Standard Year 11 Exam structure. 20 Questions.</p>
           <button 
            onClick={startQuiz}
            className="w-full py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors"
           >
             Start Paper
           </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 opacity-75">
           <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-4">
             <FileText size={24} />
           </div>
           <h3 className="text-lg font-bold text-slate-900 mb-2">Past Paper 2023 (Coming Soon)</h3>
           <p className="text-sm text-slate-500 mb-6">Full structured essay questions.</p>
           <button 
            disabled
            className="w-full py-2 bg-slate-100 text-slate-400 rounded-lg font-medium cursor-not-allowed"
           >
             Locked
           </button>
        </div>
      </div>
    </div>
  );
};