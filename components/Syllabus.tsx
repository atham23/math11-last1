import React, { useState } from 'react';
import { useApp } from '../App';
import { DICTIONARY, SYLLABUS } from '../constants';
import { Topic, Lesson } from '../types';
import { ChevronRight, PlayCircle, FileText, ArrowLeft, Bot, Sparkles, Loader2 } from 'lucide-react';
import { getLessonExplanation } from '../services/geminiService';

export const Syllabus: React.FC = () => {
  const { lang } = useApp();
  const t = DICTIONARY[lang];
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  
  // Teacher State
  const [teacherContent, setTeacherContent] = useState<string>('');
  const [isTeacherLoading, setIsTeacherLoading] = useState(false);

  const handleStartClass = async () => {
    if (!selectedLesson) return;
    setIsTeacherLoading(true);
    setTeacherContent('');
    
    const explanation = await getLessonExplanation(
      lang === 'ta' ? selectedLesson.titleTa : selectedLesson.titleEn,
      lang === 'ta' ? selectedLesson.descriptionTa : selectedLesson.descriptionEn,
      selectedLesson.content,
      lang
    );
    
    setTeacherContent(explanation);
    setIsTeacherLoading(false);
  };

  const clearSelection = () => {
    setSelectedLesson(null);
    setTeacherContent('');
    setIsTeacherLoading(false);
  };

  // Lesson Viewer
  if (selectedLesson) {
    return (
      <div className="bg-white min-h-full rounded-xl shadow-sm border border-slate-100 p-6 md:p-10 animate-in fade-in slide-in-from-bottom-4 duration-300">
        {/* Navigation */}
        <button 
          onClick={clearSelection}
          className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to {lang === 'ta' ? selectedTopic?.nameTa : selectedTopic?.nameEn}</span>
        </button>

        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          {lang === 'ta' ? selectedLesson.titleTa : selectedLesson.titleEn}
        </h1>
        <p className="text-lg text-slate-600 mb-8 border-b pb-8 border-slate-100">
           {lang === 'ta' ? selectedLesson.descriptionTa : selectedLesson.descriptionEn}
        </p>

        {/* AI Teacher Section */}
        <div className="mb-10 bg-indigo-50 border border-indigo-100 rounded-2xl p-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-10">
             <Bot size={120} />
           </div>
           
           <div className="flex items-start gap-4 relative z-10">
             <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg flex-shrink-0 border-4 border-white">
               <Bot size={28} />
             </div>
             <div className="flex-1">
               <h3 className="text-lg font-bold text-indigo-900 mb-1 flex items-center gap-2">
                 {t.teacherCorner} <Sparkles size={16} className="text-indigo-500" />
               </h3>
               
               {!teacherContent && !isTeacherLoading && (
                 <div className="mt-2">
                   <p className="text-indigo-700 text-sm mb-4">
                     {lang === 'ta' 
                       ? "இந்த பாடத்தைப் பற்றி நான் உங்களுக்கு விளக்க வேண்டுமா? நான் உங்களுக்கு தெளிவாக கற்பிக்க முடியும்." 
                       : "Would you like me to explain this lesson to you? I can teach it step-by-step just like a real class."}
                   </p>
                   <button 
                    onClick={handleStartClass}
                    className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-md flex items-center gap-2"
                   >
                     <PlayCircle size={18} />
                     {t.startClass}
                   </button>
                 </div>
               )}

               {isTeacherLoading && (
                 <div className="flex items-center gap-2 text-indigo-600 mt-2">
                   <Loader2 size={20} className="animate-spin" />
                   <span className="font-medium animate-pulse">{t.teacherThinking}</span>
                 </div>
               )}

               {teacherContent && (
                 <div className="mt-3 bg-white/80 backdrop-blur-sm rounded-xl p-5 text-slate-800 border border-indigo-100 shadow-sm leading-relaxed whitespace-pre-wrap">
                   {teacherContent}
                 </div>
               )}
             </div>
           </div>
        </div>

        {/* Static Content (Textbook Style) */}
        <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-p:text-slate-700">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">
             <FileText size={14} /> Textbook Notes
          </div>
          {/* Simple Markdown Rendering simulation */}
          {selectedLesson.content.split('\n').map((line, idx) => {
            if (line.startsWith('# ')) return <h2 key={idx} className="text-2xl font-bold mt-6 mb-4 pb-2 border-b border-slate-100">{line.replace('# ', '')}</h2>;
            if (line.startsWith('### ')) return <h3 key={idx} className="text-xl font-bold mt-6 mb-3 text-emerald-700">{line.replace('### ', '')}</h3>;
            if (line.startsWith('- ')) return <li key={idx} className="ml-4 list-disc marker:text-emerald-500 mb-1">{line.replace('- ', '')}</li>;
            if (line.startsWith('1. ')) return <li key={idx} className="ml-4 list-decimal marker:text-emerald-500 mb-1">{line.replace('1. ', '')}</li>;
            if (line.includes('$')) {
               // Very basic naive latex rendering replacement for demo
               return <p key={idx} className="mb-4 font-mono text-slate-800 bg-slate-50 p-2 rounded border border-slate-200 inline-block">{line}</p>;
            }
            if (line.trim() === '') return <br key={idx} />;
            return <p key={idx} className="mb-4 text-slate-700 leading-relaxed">{line}</p>;
          })}
        </div>

        <div className="mt-12 bg-emerald-50 border border-emerald-100 rounded-xl p-6 text-center">
          <h3 className="font-bold text-emerald-800 mb-2">Ready to practice?</h3>
          <p className="text-emerald-600 mb-4">Test your knowledge on this topic.</p>
          <button className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200">
            Start Practice Quiz
          </button>
        </div>
      </div>
    );
  }

  // Topic List
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">{t.syllabus}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SYLLABUS.map((topic) => (
          <div 
            key={topic.id}
            className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer"
            onClick={() => setSelectedTopic(topic === selectedTopic ? null : topic)}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                   <FileText size={24} />
                </div>
                <span className="text-xs font-semibold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                  {topic.lessons.length} Lessons
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">
                {lang === 'ta' ? topic.nameTa : topic.nameEn}
              </h3>
              <p className="text-sm text-slate-500">
                Full coverage of Year 11 {lang === 'ta' ? topic.nameTa : topic.nameEn}
              </p>
            </div>

            {selectedTopic?.id === topic.id && (
              <div className="bg-slate-50 border-t border-slate-100 p-4 space-y-2 animation-fade-in">
                 {topic.lessons.map(lesson => (
                   <button 
                    key={lesson.id}
                    onClick={(e) => { e.stopPropagation(); setSelectedLesson(lesson); }}
                    className="w-full text-left p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all flex items-center justify-between group-lesson"
                   >
                     <span className="text-sm font-medium text-slate-700">
                       {lang === 'ta' ? lesson.titleTa : lesson.titleEn}
                     </span>
                     <ChevronRight size={16} className="text-slate-400" />
                   </button>
                 ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};