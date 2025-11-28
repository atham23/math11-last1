import React from 'react';
import { useApp } from '../App';
import { DICTIONARY } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BookOpen, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { MAX_DAILY_SECONDS } from '../types';

export const Dashboard: React.FC = () => {
  const { lang, usageSeconds, user } = useApp();
  const t = DICTIONARY[lang];

  // Mock data for charts
  const progressData = [
    { name: 'Alg', completed: 80 },
    { name: 'Geo', completed: 45 },
    { name: 'Trig', completed: 30 },
    { name: 'Prob', completed: 90 },
    { name: 'Mens', completed: 20 },
  ];

  const COLORS = ['#10b981', '#e2e8f0'];

  const StatCard = ({ icon: Icon, title, value, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between min-w-0">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.dashboard}</h1>
          <p className="text-slate-500">{t.welcome} {user?.name}</p>
        </div>
        <div className="text-sm text-slate-500 bg-white px-4 py-2 rounded-lg border shadow-sm">
           {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={BookOpen} title={t.completed} value="12/25" color="bg-blue-500" />
        <StatCard icon={CheckCircle} title={t.doubts} value="48" color="bg-emerald-500" />
        <StatCard icon={AlertCircle} title={t.weakAreas} value="2" color="bg-amber-500" />
        <StatCard icon={Clock} title={t.todayUsage} value={`${Math.floor(usageSeconds / 60)}m`} color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100 min-w-0">
          <h2 className="text-lg font-bold text-slate-900 mb-6">{t.progress}</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                />
                <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Limit Pie */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center min-w-0">
          <h2 className="text-lg font-bold text-slate-900 mb-4 w-full text-left">{t.dailyLimit}</h2>
          <div className="relative w-48 h-48">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { value: usageSeconds }, 
                    { value: Math.max(0, MAX_DAILY_SECONDS - usageSeconds) }
                  ]}
                  innerRadius={60}
                  outerRadius={80}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                >
                  <Cell fill={usageSeconds > MAX_DAILY_SECONDS * 0.9 ? '#ef4444' : '#10b981'} />
                  <Cell fill="#f1f5f9" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-2xl font-bold text-slate-900">{Math.min(100, Math.floor((usageSeconds / MAX_DAILY_SECONDS) * 100))}%</span>
              <span className="text-xs text-slate-500">Used</span>
            </div>
          </div>
          <p className="text-center text-sm text-slate-500 mt-4 px-4">
             You have used {Math.floor(usageSeconds / 60)} minutes out of 120 minutes today.
          </p>
        </div>
      </div>
    </div>
  );
};