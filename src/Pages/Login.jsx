import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, ArrowRight, AlertCircle } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError(""); 

    // 1. Validasi Format Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Format email tidak valid!");
      return;
    }

    // 2. Validasi Password
    const passwordRegex = /^[a-zA-Z0-9]+$/;
    
    if (formData.password.length !== 8) {
      setError("Password harus pas 8 karakter!");
      return;
    }

    if (!passwordRegex.test(formData.password)) {
      setError("Password hanya boleh Huruf dan Angka saja!");
      return;
    }

    // --- JIKA LOLOS VALIDASI ---
    localStorage.setItem('isLoggedIn', 'true');
    
    if (!localStorage.getItem('userProfile')) {
      const defaultProfile = {
        name: formData.email.split('@')[0].toUpperCase(),
        bio: "Love cooking and exploring new flavors.",
      };
      localStorage.setItem('userProfile', JSON.stringify(defaultProfile));
    }

    navigate('/profile');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden font-sans">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-60" 
          alt="login-bg"
        />
        <div className="absolute inset-0 bg-linear-to-tr from-black/80 via-black/40 to-black/20"></div>
      </div>

      <div className="relative z-10 w-full max-w-md bg-white/3 backdrop-blur-md border border-white/20 rounded-[3.5rem] p-12 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
        
        {/* HEADER */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 rounded-2xl border border-emerald-500/30 mb-6">
            <LogIn className="text-emerald-500" size={28} />
          </div>
          <h2 className="text-white text-4xl font-black italic uppercase tracking-tighter drop-shadow-2xl">
            Welcome Back
          </h2>
        </div>

        {/* PESAN ERROR VALIDASI */}
        {error && (
          <div className="mb-6 flex items-center gap-3 bg-red-500/10 border border-red-500/20 p-4 rounded-2xl animate-in fade-in slide-in-from-top-2 duration-300">
            <AlertCircle className="text-red-500" size={18} />
            <p className="text-red-500 text-[11px] font-black uppercase tracking-widest">{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          {/* INPUT EMAIL */}
          <div className="space-y-2">
            <label className="text-white/20 text-[10px] font-black uppercase tracking-widest ml-4">Email</label>
            <div className="relative group">
              <Mail className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${error.includes('email') ? 'text-red-500' : 'text-white/20 group-focus-within:text-emerald-500'}`} size={18} />
              <input 
                type="text" 
                placeholder="yusri@gmail.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className={`w-full bg-black/40 border ${error.includes('email') ? 'border-red-500/50' : 'border-white/5'} rounded-2xl py-5 pl-14 pr-6 text-white text-sm font-bold focus:border-emerald-500 focus:outline-none transition-all`}
              />
            </div>
          </div>

          {/* INPUT PASSWORD */}
          <div className="space-y-2">
            <label className="text-white/20 text-[10px] font-black uppercase tracking-widest ml-4">Password (8 Alphanumeric)</label>
            <div className="relative group">
              <Lock className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${error.includes('Password') || error.includes('8') ? 'text-red-500' : 'text-white/20 group-focus-within:text-emerald-500'}`} size={18} />
              <input 
                type="password" 
                placeholder="Ex: hasanah2245"
                value={formData.password}
                maxLength={8}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className={`w-full bg-black/40 border ${error.includes('Password') || error.includes('8') ? 'border-red-500/50' : 'border-white/5'} rounded-2xl py-5 pl-14 pr-6 text-white text-sm font-bold focus:border-emerald-500 focus:outline-none transition-all`}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="group w-full bg-emerald-500 hover:bg-white text-black py-5 rounded-2xl font-black uppercase text-[11px] tracking-[0.4em] transition-all shadow-[0_10px_30px_rgba(16,185,129,0.4)] active:scale-95 flex items-center justify-center gap-2"
          >
            Sign In Now
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

      </div>
    </div>
  );
}