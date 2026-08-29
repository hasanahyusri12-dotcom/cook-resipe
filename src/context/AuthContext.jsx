import React, { useState, createContext } from 'react';
export const AuthContext = createContext();

const DEMO_USERS = [
  { id: 1, username: 'yusri', password: '123456', name: 'Yusri' },
  { id: 2, username: 'hasanah', password: '123456', name: 'Hasanah' },
  { id: 3, username: 'demo', password: 'demo', name: 'Demo User' },
];

const USERS_KEY = 'cookrecipe-registered';
const SESSION_KEY = 'cookrecipe-user';

function loadRegisteredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const registered = raw ? JSON.parse(raw) : [];
    // Gabung demo + registered, hindari duplikat username
    const map = new Map();
    [...DEMO_USERS, ...registered].forEach((u) => {
      if (u?.username) map.set(u.username.toLowerCase(), u);
    });
    return Array.from(map.values());
  } catch {
    return [...DEMO_USERS];
  }
}

function saveRegisteredUsers(users) {
  // Simpan hanya user non-demo (id > 3 atau bukan demo usernames)
  const demoUsernames = new Set(DEMO_USERS.map((u) => u.username.toLowerCase()));
  const toSave = users.filter((u) => !demoUsernames.has(u.username.toLowerCase()));
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(toSave));
  } catch (e) {
    console.warn('Gagal simpan users:', e);
  }
}

function restoreSession() {
  const saved = localStorage.getItem(SESSION_KEY);
  if (!saved) return null;
  try {
    const session = JSON.parse(saved);
    // Sinkronkan name/username terbaru dari data user terdaftar
    const fresh = loadRegisteredUsers().find((u) => u.id === session.id);
    if (fresh) {
      const updated = { id: fresh.id, username: fresh.username, name: fresh.name };
      localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
      return updated;
    }
    return session;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  // Baca session langsung saat inisialisasi state (bukan di useEffect),
  // biar gak kena react-hooks/set-state-in-effect dan gak ada "loading flicker".
  const [user, setUser] = useState(() => restoreSession());
  const [loading] = useState(false);

  const login = (username, password) => {
    const users = loadRegisteredUsers();
    const found = users.find(
      (u) => u.username === username && u.password === password
    );
    if (!found) {
      return { success: false, message: 'Username atau password salah' };
    }
    const session = { id: found.id, username: found.username, name: found.name };
    setUser(session);
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { success: true };
  };

  const register = (username, password, name) => {
    const users = loadRegisteredUsers();
    if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
      return { success: false, message: 'Username sudah dipakai' };
    }
    if (username.length < 3) {
      return { success: false, message: 'Username minimal 3 karakter' };
    }
    if (password.length < 4) {
      return { success: false, message: 'Password minimal 4 karakter' };
    }
    const newUser = {
      id: Date.now(),
      username,
      password,
      name: name || username,
    };
    const next = [...users, newUser];
    saveRegisteredUsers(next);
    const session = { id: newUser.id, username: newUser.username, name: newUser.name };
    setUser(session);
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { success: true };
  };

  const updateProfile = ({ name, username, currentPassword, newPassword }) => {
    if (!user) return { success: false, message: 'Belum login' };

    const users = loadRegisteredUsers();
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx === -1) return { success: false, message: 'User tidak ditemukan' };

    const current = { ...users[idx] };

    // Validasi username baru
    if (username && username !== current.username) {
      if (username.length < 3) {
        return { success: false, message: 'Username minimal 3 karakter' };
      }
      if (users.some((u) => u.id !== user.id && u.username.toLowerCase() === username.toLowerCase())) {
        return { success: false, message: 'Username sudah dipakai' };
      }
      current.username = username.trim();
    }

    // Update nama
    if (name !== undefined && name.trim()) {
      current.name = name.trim();
    }

    // Ganti password (opsional)
    if (newPassword) {
      if (!currentPassword) {
        return { success: false, message: 'Masukkan password saat ini' };
      }
      if (current.password !== currentPassword) {
        return { success: false, message: 'Password saat ini salah' };
      }
      if (newPassword.length < 4) {
        return { success: false, message: 'Password baru minimal 4 karakter' };
      }
      current.password = newPassword;
    }

    const next = [...users];
    next[idx] = current;
    saveRegisteredUsers(next);

    // Update session (tanpa password)
    const session = { id: current.id, username: current.username, name: current.name };
    setUser(session);
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));

    return { success: true, message: 'Profil berhasil diperbarui' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        loading,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
