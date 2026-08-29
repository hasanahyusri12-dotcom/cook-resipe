import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, UserPlus, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/useAuth';

const Login = () => {
  const { login, register, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // login | register
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/');
    }
  }, [isLoggedIn, navigate]);

  if (isLoggedIn) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result =
      mode === 'login'
        ? login(username.trim(), password)
        : register(username.trim(), password, name.trim());

    setLoading(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl mb-4">
            <span className="text-2xl">🍳</span>
          </div>
          <h1 className="text-2xl font-bold text-stone-900">
            {mode === 'login' ? 'Masuk' : 'Daftar Member'}
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            {mode === 'login'
              ? 'Masuk untuk simpan favorit & komentar'
              : 'Buat akun gratis untuk akses penuh'}
          </p>
        </div>

        {/* Demo accounts hint */}
        {mode === 'login' && (
          <div className="mb-5 p-3 bg-orange-50 rounded-xl text-xs text-orange-700">
            <p className="font-medium mb-1">Akun demo:</p>
            <p>username: <b>demo</b> / password: <b>demo</b></p>
            <p>username: <b>yusri</b> / password: <b>123456</b></p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">Nama</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap"
                className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-400"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username"
              required
              className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-400 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors disabled:opacity-60"
          >
            {mode === 'login' ? (
              <>
                <LogIn className="w-4 h-4" /> Masuk
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" /> Daftar
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-stone-500">
          {mode === 'login' ? (
            <p>
              Belum punya akun?{' '}
              <button
                onClick={() => { setMode('register'); setError(''); }}
                className="text-orange-600 font-medium hover:underline"
              >
                Daftar sekarang
              </button>
            </p>
          ) : (
            <p>
              Sudah punya akun?{' '}
              <button
                onClick={() => { setMode('login'); setError(''); }}
                className="text-orange-600 font-medium hover:underline"
              >
                Masuk
              </button>
            </p>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-stone-400 mt-6">
        <Link to="/" className="hover:text-stone-600">← Kembali ke beranda</Link>
      </p>
    </div>
  );
};

export default Login;
