import React, { createContext, useContext, useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { User, Language, MAX_DAILY_SECONDS } from './types';
import { Auth } from './components/Auth';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Syllabus } from './components/Syllabus';
import { AiTutor } from './components/AiTutor';
import { ExamCenter } from './components/ExamCenter';
import { DICTIONARY } from './constants';
import { Lock } from 'lucide-react';

// --- Context & Types ---

interface AppContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  lang: Language;
  setLang: (l: Language) => void;
  usageSeconds: number;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export const useApp = () => useContext(AppContext);

// --- Main App Component ---

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [lang, setLang] = useState<Language>('en');
  const [usageSeconds, setUsageSeconds] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  // -- Usage Timer Logic --
  useEffect(() => {
    // Load state from local storage on mount
    const storedUser = localStorage.getItem('math11_user');
    if (storedUser) setUser(JSON.parse(storedUser));
    
    const storedDate = localStorage.getItem('math11_date');
    const today = new Date().toISOString().split('T')[0];
    
    if (storedDate === today) {
      const savedSeconds = parseInt(localStorage.getItem('math11_seconds') || '0');
      setUsageSeconds(savedSeconds);
    } else {
      localStorage.setItem('math11_date', today);
      setUsageSeconds(0);
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    
    if (usageSeconds >= MAX_DAILY_SECONDS) {
      setIsLocked(true);
      return;
    }

    const interval = setInterval(() => {
      setUsageSeconds(prev => {
        const newValue = prev + 1;
        localStorage.setItem('math11_seconds', newValue.toString());
        return newValue;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [user, usageSeconds]);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('math11_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('math11_user');
  };

  if (!user) {
    return (
      <AppContext.Provider value={{ user, login, logout, lang, setLang, usageSeconds }}>
         <Auth />
      </AppContext.Provider>
    );
  }

  // Locked Screen
  if (isLocked) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 text-center">
        <div className="bg-white p-10 rounded-2xl max-w-md w-full">
           <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600">
             <Lock size={40} />
           </div>
           <h1 className="text-2xl font-bold text-slate-900 mb-2">{DICTIONARY[lang].locked}</h1>
           <p className="text-slate-600 mb-6">{DICTIONARY[lang].lockedMsg}</p>
           <button 
             onClick={logout}
             className="px-6 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 font-medium"
           >
             {DICTIONARY[lang].logout}
           </button>
        </div>
      </div>
    );
  }

  return (
    <AppContext.Provider value={{ user, login, logout, lang, setLang, usageSeconds }}>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/syllabus" element={<Syllabus />} />
            <Route path="/tutor" element={<AiTutor />} />
            <Route path="/exams" element={<ExamCenter />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppContext.Provider>
  );
};

export default App;