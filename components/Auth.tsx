import React, { useState } from 'react';
import { useApp } from '../App';
import { DICTIONARY } from '../constants';
import { Loader2, ShieldCheck, KeyRound, ArrowLeft, MailCheck } from 'lucide-react';
import { registerUser, loginUser, checkUserExists, resetPassword } from '../services/authService';

type AuthView = 'login' | 'register' | 'forgot' | 'verify';
type ForgotStage = 'email' | 'otp' | 'password';

export const Auth: React.FC = () => {
  const { lang, login } = useApp();
  const t = DICTIONARY[lang];
  const [view, setView] = useState<AuthView>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Forgot Password State
  const [forgotStage, setForgotStage] = useState<ForgotStage>('email');
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [otp, setOtp] = useState('');

  // Reset error when switching views
  const switchView = (v: AuthView) => {
    setView(v);
    setError(null);
    setOtp('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await loginUser(email, password);
    
    if (result.success && result.user) {
      login(result.user);
    } else {
      setError(result.message ? (t as any)[result.message] : t.invalidCredentials);
    }
    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Check if user exists before showing verify screen
    const exists = await checkUserExists(email);
    if (exists) {
      setError(t.userExists);
      setLoading(false);
      return;
    }

    // Move to verification step
    setLoading(false);
    switchView('verify');
  };

  const handleVerifyAndCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (otp !== '1234') {
      setError(t.invalidOtp);
      setLoading(false);
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      school,
      district: 'Colombo',
      createdAt: Date.now()
    };

    const result = await registerUser(newUser, password);

    if (result.success) {
      alert(t.accountCreated);
      switchView('login');
    } else {
      setError(result.message ? (t as any)[result.message] : 'Error creating account');
    }
    setLoading(false);
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (forgotStage === 'email') {
      const exists = await checkUserExists(email);
      if (exists) {
        setForgotStage('otp');
      } else {
        setError(t.userNotFound);
      }
    } else if (forgotStage === 'otp') {
      if (otp === '1234') {
        setForgotStage('password');
      } else {
        setError(t.invalidOtp);
      }
    } else if (forgotStage === 'password') {
      const success = await resetPassword(email, password);
      if (success) {
        alert(t.resetSuccess);
        switchView('login');
        setForgotStage('email');
        setPassword('');
      } else {
        setError("Error resetting password");
      }
    }
    setLoading(false);
  };

  const renderForgotView = () => (
    <div className="space-y-6">
       <div className="flex items-center gap-2 mb-4">
         <button type="button" onClick={() => switchView('login')} className="text-slate-400 hover:text-slate-600">
           <ArrowLeft size={20} />
         </button>
         <h2 className="text-xl font-bold text-slate-900">{t.resetTitle}</h2>
       </div>

       <form onSubmit={handleForgotSubmit} className="space-y-4">
         {error && <div className="p-3 text-sm bg-red-50 text-red-600 rounded-lg">{error}</div>}

         {forgotStage === 'email' && (
           <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
             <div className="bg-emerald-50 text-emerald-800 p-3 rounded-lg text-sm border border-emerald-100">
               {lang === 'ta' ? 'அடையாளத்தைச் சரிபார்க்க உங்கள் மின்னஞ்சலை உள்ளிடவும்.' : 'Enter your email to verify identity.'}
             </div>
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
               <input 
                 required 
                 type="email" 
                 value={email}
                 onChange={e => setEmail(e.target.value)}
                 placeholder={t.emailPlaceholder}
                 className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
               />
             </div>
             <button type="submit" disabled={loading} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 flex justify-center gap-2">
               {loading && <Loader2 size={18} className="animate-spin" />}
               {t.sendOtp}
             </button>
           </div>
         )}

         {forgotStage === 'otp' && (
           <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
             <div className="bg-blue-50 text-blue-800 p-3 rounded-lg text-sm border border-blue-100">
               {t.otpSent} (Use 1234)
             </div>
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">OTP Code</label>
               <input 
                 required 
                 type="text" 
                 value={otp}
                 maxLength={4}
                 onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                 placeholder="1234"
                 className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none tracking-widest text-center text-xl font-mono"
               />
             </div>
             <button type="submit" disabled={loading} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 flex justify-center gap-2">
               {loading && <Loader2 size={18} className="animate-spin" />}
               {t.verifyOtp}
             </button>
           </div>
         )}

         {forgotStage === 'password' && (
           <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
               <input 
                 required 
                 type="password" 
                 value={password}
                 onChange={e => setPassword(e.target.value)}
                 placeholder={t.newPassPlaceholder}
                 className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
               />
             </div>
             <button type="submit" disabled={loading} className="w-full bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 flex justify-center gap-2">
               {loading && <Loader2 size={18} className="animate-spin" />}
               {t.resetBtn}
             </button>
           </div>
         )}
       </form>
    </div>
  );

  const renderVerifyView = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <MailCheck size={32} />
        </div>
        <h2 className="text-xl font-bold text-slate-900">{t.verifyEmailTitle}</h2>
        <p className="text-slate-500 text-sm mt-2">{t.verifyEmailMsg}</p>
      </div>

      <form onSubmit={handleVerifyAndCreate} className="space-y-4">
        {error && <div className="p-3 text-sm bg-red-50 text-red-600 rounded-lg">{error}</div>}
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">OTP Code</label>
          <input 
            required 
            type="text" 
            value={otp}
            maxLength={4}
            onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
            placeholder="1234"
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none tracking-widest text-center text-xl font-mono"
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
        >
          {loading && <Loader2 size={18} className="animate-spin" />}
          {t.confirmBtn}
        </button>

        <button 
          type="button"
          onClick={() => switchView('register')}
          className="w-full text-slate-500 text-sm hover:text-slate-800"
        >
          Cancel
        </button>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-emerald-600 p-8 text-center relative">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm text-white">
            <span className="text-3xl font-bold">M</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Mathematics 11</h1>
          <p className="text-emerald-100 text-sm mt-2">Sri Lanka's Best Math Learning App</p>
        </div>

        <div className="p-8">
           {view === 'forgot' ? renderForgotView() : 
            view === 'verify' ? renderVerifyView() : (
             <>
               <h2 className="text-xl font-bold text-slate-900 mb-6 text-center">
                 {view === 'login' ? t.login : t.register}
               </h2>

               <form onSubmit={view === 'login' ? handleLogin : handleRegister} className="space-y-4 animate-in fade-in duration-300">
                 {error && <div className="p-3 text-sm bg-red-50 text-red-600 rounded-lg">{error}</div>}

                 {view === 'register' && (
                   <>
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                       <input 
                         required 
                         type="text"
                         value={name}
                         onChange={e => setName(e.target.value)}
                         className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">School</label>
                       <input 
                         required 
                         type="text" 
                         value={school}
                         onChange={e => setSchool(e.target.value)}
                         className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                       />
                     </div>
                   </>
                 )}
                 
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                   <input 
                     required 
                     type="email" 
                     value={email}
                     onChange={e => setEmail(e.target.value)}
                     className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                   <input 
                     required 
                     type="password" 
                     value={password}
                     onChange={e => setPassword(e.target.value)}
                     className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                   />
                 </div>

                 <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                 >
                   {loading && <Loader2 size={18} className="animate-spin" />}
                   {view === 'login' ? 'Sign In' : 'Next: Verify Email'}
                 </button>
               </form>

               {view === 'login' && (
                 <div className="mt-4 text-center">
                   <button 
                     type="button"
                     onClick={() => { switchView('forgot'); setForgotStage('email'); setEmail(''); }}
                     className="text-sm text-slate-500 hover:text-emerald-600 flex items-center justify-center gap-1 mx-auto"
                   >
                     <KeyRound size={14} />
                     {t.forgotPassword}
                   </button>
                 </div>
               )}

               <div className="mt-6 text-center pt-4 border-t border-slate-100">
                 <button 
                   type="button"
                   onClick={() => switchView(view === 'login' ? 'register' : 'login')}
                   className="text-sm text-emerald-600 font-medium hover:underline"
                 >
                   {view === 'login' ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                 </button>
               </div>
             </>
           )}
           
           <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-slate-400 text-xs">
             <ShieldCheck size={14} />
             <span>Secure AI-Enhanced Login</span>
           </div>
        </div>
      </div>
    </div>
  );
};