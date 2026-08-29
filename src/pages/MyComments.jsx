import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle, Trash2, Pencil, Lock, LogIn, BookOpen,
  X, Check, ExternalLink,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useInteraction } from '../context/useInteraction';

const MyComments = () => {
  const { isLoggedIn } = useAuth();
  const { getMyComments, deleteComment, editComment } = useInteraction();
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [error, setError] = useState('');

  // Re-render when comments change (getMyComments depends on comments state)
  const myComments = useMemo(() => getMyComments(), [getMyComments]);

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-50 rounded-2xl mb-4">
          <Lock className="w-7 h-7 text-orange-400" />
        </div>
        <h2 className="text-xl font-semibold text-stone-800 mb-2">Khusus Member</h2>
        <p className="text-stone-500 mb-6">
          Login untuk melihat dan mengelola komentarmu.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-full transition-colors"
        >
          <LogIn className="w-4 h-4" /> Masuk Sekarang
        </Link>
      </div>
    );
  }

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const startEdit = (c) => {
    setEditingId(c.id);
    setEditText(c.text);
    setError('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
    setError('');
  };

  const saveEdit = (c) => {
    setError('');
    const result = editComment(c.mealId, c.id, editText);
    if (result.success) {
      setEditingId(null);
      setEditText('');
    } else {
      setError(result.message);
    }
  };

  const handleDelete = (c) => {
    if (confirm('Hapus komentar ini?')) {
      deleteComment(c.mealId, c.id);
      if (editingId === c.id) cancelEdit();
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 flex items-center gap-2">
          <MessageCircle className="w-7 h-7 text-orange-500" />
          Komentar Saya
        </h1>
        <p className="text-stone-500 mt-1 text-sm">
          {myComments.length === 0
            ? 'Belum ada komentar'
            : `${myComments.length} komentar`}
        </p>
      </div>

      {myComments.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-stone-100">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-50 rounded-2xl mb-4">
            <MessageCircle className="w-7 h-7 text-orange-400" />
          </div>
          <h3 className="text-xl font-semibold text-stone-800 mb-2">Belum ada komentar</h3>
          <p className="text-stone-500 mb-6 max-w-sm mx-auto">
            Komentar yang kamu tulis di detail resep akan muncul di sini.
          </p>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-full transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            Jelajahi Resep
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myComments.map((c) => (
            <div
              key={`${c.mealId}-${c.id}`}
              className="bg-white rounded-2xl border border-stone-100 p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 text-xs text-stone-400">
                  <span>{formatDate(c.date)}</span>
                  {c.editedAt && (
                    <span className="text-stone-300">· diedit {formatDate(c.editedAt)}</span>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {editingId !== c.id && (
                    <>
                      <button
                        onClick={() => startEdit(c)}
                        className="p-1.5 text-stone-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors"
                        title="Edit komentar"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(c)}
                        className="p-1.5 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus komentar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {editingId === c.id ? (
                <div>
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-400 resize-none"
                    autoFocus
                  />
                  {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => saveEdit(c)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" /> Simpan
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 text-stone-600 hover:bg-stone-100 text-sm font-medium rounded-lg transition-colors"
                    >
                      <X className="w-3.5 h-3.5" /> Batal
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-stone-700 leading-relaxed mb-3">{c.text}</p>
              )}

              <Link
                to={`/recipe/${c.mealId}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-500 hover:text-orange-600 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Lihat resep
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyComments;
