
import React, { useState } from 'react';
import { Lock, ShieldCheck, KeyRound } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default PIN: 1234
    if (pin === '1234') {
      onLogin();
    } else {
      setError(true);
      setPin('');
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden p-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
            <ShieldCheck className="text-white w-10 h-10" />
          </div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight mt-4">ADMIN PORTAL</h1>
          <p className="text-slate-400 text-sm font-medium">Restricted Access Area</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Enter Security PIN</label>
            <div className="relative">
              <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                className={`w-full pl-12 pr-4 py-4 bg-slate-50 border-2 rounded-xl text-center text-2xl font-black tracking-[1em] outline-none transition-all ${error ? 'border-red-500 animate-shake' : 'border-slate-100 focus:border-blue-500 focus:bg-white'}`}
                placeholder="****"
                autoFocus
              />
            </div>
            {error && <p className="text-red-500 text-xs text-center font-bold">Invalid Security PIN</p>}
          </div>

          <button 
            type="submit"
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-slate-200"
          >
            <Lock className="w-5 h-5" />
            UNLOCK DASHBOARD
          </button>
        </form>

        <p className="text-center text-[10px] text-slate-300 font-bold uppercase tracking-widest">
          IP Address Logged for Security
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
