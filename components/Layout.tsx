import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Bot, 
  GraduationCap, 
  Settings, 
  Menu, 
  X,
  LogOut,
  Clock
} from 'lucide-react';
import { DICTIONARY } from '../constants';
import { useApp } from '../App';
import { MAX_DAILY_SECONDS } from '../types';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, setLang, usageSeconds, user, logout } = useApp();
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const t = DICTIONARY[lang];

  const formatTime = (seconds: number) => {
    const remaining = Math.max(0, MAX_DAILY_SECONDS - seconds);
    const h = Math.floor(remaining / 3600);
    const m = Math.floor((remaining % 3600) / 60);
    return `${h}h ${m}m`;
  };

  const percentageUsed = (usageSeconds / MAX_DAILY_SECONDS) * 100;
  const isWarning = percentageUsed > 80;

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        onClick={() => setSidebarOpen(false)}
        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          isActive 
            ? 'bg-emerald-100 text-emerald-700 font-medium' 
            : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        <Icon size={20} />
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 text-emerald-600 font-bold text-xl">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">M</div>
            <span>Maths 11</span>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          <NavItem to="/dashboard" icon={LayoutDashboard} label={t.dashboard} />
          <NavItem to="/syllabus" icon={BookOpen} label={t.syllabus} />
          <NavItem to="/tutor" icon={Bot} label={t.aiTutor} />
          <NavItem to="/exams" icon={GraduationCap} label={t.exams} />
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-100">
          <div className="mb-4">
             <p className="text-xs text-slate-500 mb-1 font-semibold uppercase">{t.language}</p>
             <div className="flex bg-slate-100 rounded-lg p-1">
               <button 
                onClick={() => setLang('ta')}
                className={`flex-1 text-sm py-1 rounded ${lang === 'ta' ? 'bg-white shadow text-emerald-700' : 'text-slate-500'}`}
               >தமிழ்</button>
               <button 
                onClick={() => setLang('en')}
                className={`flex-1 text-sm py-1 rounded ${lang === 'en' ? 'bg-white shadow text-emerald-700' : 'text-slate-500'}`}
               >ENG</button>
             </div>
          </div>

          <button 
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8">
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="flex-1 flex justify-end items-center gap-4">
            {/* Daily Timer */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${
              isWarning ? 'bg-red-50 border-red-200 text-red-600' : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}>
              <Clock size={16} />
              <div className="flex flex-col md:flex-row md:gap-2 items-baseline">
                <span className="text-xs font-medium uppercase opacity-75">{t.timeLeft}:</span>
                <span className="font-bold tabular-nums">{formatTime(usageSeconds)}</span>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-3 border-l pl-4 border-slate-200">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                {user?.name.charAt(0)}
              </div>
              <div className="text-sm">
                <p className="font-medium text-slate-900">{user?.name}</p>
                <p className="text-slate-500 text-xs">{user?.school}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 md:p-8 relative">
           {children}
        </main>
      </div>
    </div>
  );
};