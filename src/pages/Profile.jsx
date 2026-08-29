import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User, Lock, Save, Eye, EyeOff, LogIn, CheckCircle, AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';

const USERNAME_RE = /^[a-zA-Z0-9_]+$/;

function validate({ name, username, currentPassword, newPassword, confirmPassword }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Nama wajib diisi';
  } else if (name.trim().length < 2) {
    errors.name = 'Nama minimal 2 karakter';
  }

  if (!username.trim()) {
    errors.username = 'Username wajib diisi';
  } else if (username.trim().length < 3) {
    errors.username = 'Username minimal 3 karakter';
  } else if (!USERNAME_RE.test(username.trim())) {
    errors.username = 'Username cuma boleh huruf, angka, dan underscore';
  }

  // Password baru hanya divalidasi kalau salah satu dari 3 field password diisi
  const wantsPasswordChange = currentPassword || newPassword || confirmPassword;
  if (wantsPasswordChange) {
    if (!currentPassword) {
      errors.currentPassword = 'Masukkan password saat ini';
    }
    if (!newPassword) {
      errors.newPassword = 'Password baru wajib diisi';
    } else if (newPassword.length < 4) {
      errors.newPassword = 'Password baru minimal 4 karakter';
    }
    if (!confirmPassword) {
      errors.confirmPassword = 'Konfirmasi password wajib diisi';
    } else if (newPassword && confirmPassword !== newPassword) {
      errors.confirmPassword = 'Konfirmasi tidak cocok dengan password baru';
    }
  }

  return errors;
}

const FieldError = ({ error }) =>
  error ? (
    <p className="flex items-center gap-1 text-xs text-red-500 mt-1.5">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
      {error}
    </p>
  ) : null;

const Profile = () => {
  const { user, isLoggedIn, updateProfile } = useAuth();

  // Nilai awal form diambil langsung dari user saat komponen pertama kali
  // render (bukan lewat useEffect), biar gak ada state sync tambahan.
  const [name, setName] = useState(() => user?.name || '');
  const [username, setUsername] = useState(() => user?.username || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [message, setMessage] = useState(null); // { type: 'success'|'error', text }
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-50 rounded-2xl mb-4">
          <Lock className="w-7 h-7 text-orange-400" />
        </div>
        <h2 className="text-xl font-semibold text-stone-800 mb-2">Khusus Member</h2>
        <p className="text-stone-500 mb-6">Login untuk melihat dan mengedit profilmu.</p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-full transition-colors"
        >
          <LogIn className="w-4 h-4" /> Masuk Sekarang
        </Link>
      </div>
    );
  }

  const errors = validate({ name, username, currentPassword, newPassword, confirmPassword });
  const hasErrors = Object.keys(errors).length > 0;
  const markTouched = (field) => setTouched((prev) => ({ ...prev, [field]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(null);

    // Tandai semua field udah "disentuh" biar semua error kelihatan kalau ada
    setTouched({
      name: true, username: true,
      currentPassword: true, newPassword: true, confirmPassword: true,
    });

    if (hasErrors) {
      setMessage({ type: 'error', text: 'Cek lagi isian yang masih merah ya' });
      return;
    }

    setLoading(true);
    const result = updateProfile({
      name: name.trim(),
      username: username.trim(),
      currentPassword: currentPassword || undefined,
      newPassword: newPassword || undefined,
    });
    setLoading(false);

    if (result.success) {
      setMessage({ type: 'success', text: result.message || 'Profil berhasil diperbarui' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTouched({});
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 flex items-center gap-2">
          <User className="w-7 h-7 text-orange-500" />
          Profil Saya
        </h1>
        <p className="text-stone-500 mt-1 text-sm">Lihat dan edit data akunmu</p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 sm:p-8">
        {/* Avatar */}
        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-stone-100">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-md">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <p className="font-semibold text-stone-900 text-lg">{user?.name}</p>
            <p className="text-sm text-stone-500">@{user?.username}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Nama */}
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Nama</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => markTouched('name')}
              className={`w-full px-4 py-2.5 text-sm bg-stone-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                touched.name && errors.name
                  ? 'border-red-300 focus:ring-red-300/50 focus:border-red-400'
                  : 'border-stone-200 focus:ring-orange-400/50 focus:border-orange-400'
              }`}
              placeholder="Nama lengkap"
            />
            {touched.name && <FieldError error={errors.name} />}
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onBlur={() => markTouched('username')}
              className={`w-full px-4 py-2.5 text-sm bg-stone-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                touched.username && errors.username
                  ? 'border-red-300 focus:ring-red-300/50 focus:border-red-400'
                  : 'border-stone-200 focus:ring-orange-400/50 focus:border-orange-400'
              }`}
              placeholder="username"
            />
            {touched.username && <FieldError error={errors.username} />}
          </div>

          <div className="pt-2 border-t border-stone-100">
            <p className="text-sm font-medium text-stone-700 mb-3">Ganti Password (opsional)</p>

            {/* Password saat ini */}
            <div className="mb-4">
              <label className="block text-xs text-stone-500 mb-1.5">Password saat ini</label>
              <div className="relative">
                <input
                  type={showCurrent ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  onBlur={() => markTouched('currentPassword')}
                  className={`w-full px-4 py-2.5 text-sm bg-stone-50 border rounded-xl focus:outline-none focus:ring-2 transition-all pr-10 ${
                    touched.currentPassword && errors.currentPassword
                      ? 'border-red-300 focus:ring-red-300/50 focus:border-red-400'
                      : 'border-stone-200 focus:ring-orange-400/50 focus:border-orange-400'
                  }`}
                  placeholder="Kosongkan jika tidak ganti"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {touched.currentPassword && <FieldError error={errors.currentPassword} />}
            </div>

            {/* Password baru */}
            <div className="mb-4">
              <label className="block text-xs text-stone-500 mb-1.5">Password baru</label>
              <div className="relative">
                <input
                  type={showNew ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  onBlur={() => markTouched('newPassword')}
                  className={`w-full px-4 py-2.5 text-sm bg-stone-50 border rounded-xl focus:outline-none focus:ring-2 transition-all pr-10 ${
                    touched.newPassword && errors.newPassword
                      ? 'border-red-300 focus:ring-red-300/50 focus:border-red-400'
                      : 'border-stone-200 focus:ring-orange-400/50 focus:border-orange-400'
                  }`}
                  placeholder="Minimal 4 karakter"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {touched.newPassword && <FieldError error={errors.newPassword} />}
            </div>

            {/* Konfirmasi */}
            <div>
              <label className="block text-xs text-stone-500 mb-1.5">Konfirmasi password baru</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => markTouched('confirmPassword')}
                className={`w-full px-4 py-2.5 text-sm bg-stone-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  touched.confirmPassword && errors.confirmPassword
                    ? 'border-red-300 focus:ring-red-300/50 focus:border-red-400'
                    : 'border-stone-200 focus:ring-orange-400/50 focus:border-orange-400'
                }`}
                placeholder="Ulangi password baru"
              />
              {touched.confirmPassword && <FieldError error={errors.confirmPassword} />}
            </div>
          </div>

          {/* Message */}
          {message && (
            <div
              className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm ${
                message.type === 'success'
                  ? 'bg-green-50 text-green-700'
                  : 'bg-red-50 text-red-600'
              }`}
            >
              {message.type === 'success' ? (
                <CheckCircle className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-medium rounded-xl transition-colors"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
