import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Heart, MapPin, Tag, ExternalLink, Youtube,
  ThumbsUp, MessageCircle, Send, Trash2, Lock, LogIn, Pencil, Check, X,
} from 'lucide-react';
import { api, extractIngredients, formatInstructions } from '../service/Api';
import { useFavorites } from '../context/useFavorites';
import { useInteraction } from '../context/useInteraction';
import { useAuth } from '../context/useAuth';

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn, user } = useAuth();
  const { toggleFavorite, isFavorite } = useFavorites();
  const {
    toggleLike, getLikeCount, hasLiked,
    getComments, addComment, deleteComment, editComment, getCommentCount,
  } = useInteraction();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editError, setEditError] = useState('');

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    const load = async () => {
      setLoading(true);
      const data = await api.getMealById(id);
      setMeal(data);
      setLoading(false);
    };
    load();
  }, [id, isLoggedIn, navigate]);

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <Lock className="w-12 h-12 text-stone-300 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-stone-800 mb-2">Khusus Member</h2>
        <p className="text-stone-500 mb-6">Login untuk melihat detail resep, simpan favorit, dan berkomentar.</p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-orange-500 text-white font-medium rounded-full"
        >
          <LogIn className="w-4 h-4" /> Masuk Sekarang
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="h-8 w-32 skeleton rounded mb-6" />
        <div className="aspect-video skeleton rounded-2xl mb-8" />
        <div className="space-y-3">
          <div className="h-8 skeleton rounded w-2/3" />
          <div className="h-4 skeleton rounded w-1/3" />
        </div>
      </div>
    );
  }

  if (!meal) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <h2 className="text-xl font-semibold text-stone-800 mb-2">Resep tidak ditemukan</h2>
        <Link to="/recipes" className="text-orange-500 hover:underline">Kembali ke daftar resep</Link>
      </div>
    );
  }

  const ingredients = extractIngredients(meal);
  const steps = formatInstructions(meal.strInstructions);
  const favorited = isFavorite(meal.idMeal);
  const liked = hasLiked(meal.idMeal);
  const likeCount = getLikeCount(meal.idMeal);
  const comments = getComments(meal.idMeal);

  const handleComment = (e) => {
    e.preventDefault();
    setCommentError('');
    const result = addComment(meal.idMeal, commentText);
    if (result.success) {
      setCommentText('');
    } else {
      setCommentError(result.message);
    }
  };

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up">
      <Link
        to="/recipes"
        className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-800 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Kembali
      </Link>

      {/* Hero image */}
      <div className="relative rounded-2xl overflow-hidden mb-8 shadow-lg">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full aspect-[16/9] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 drop-shadow">
            {meal.strMeal}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-white/90">
            {meal.strCategory && (
              <span className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <Tag className="w-3.5 h-3.5" /> {meal.strCategory}
              </span>
            )}
            {meal.strArea && (
              <span className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <MapPin className="w-3.5 h-3.5" /> {meal.strArea}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 mb-10">
        <button
          onClick={() => toggleLike(meal.idMeal)}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
            liked
              ? 'bg-blue-500 text-white shadow-md shadow-blue-200'
              : 'bg-white border border-stone-200 text-stone-600 hover:border-blue-300 hover:text-blue-600'
          }`}
        >
          <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
          {likeCount > 0 ? likeCount : ''} Like
        </button>

        <button
          onClick={() => toggleFavorite(meal)}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
            favorited
              ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
              : 'bg-white border border-stone-200 text-stone-600 hover:border-orange-300 hover:text-orange-600'
          }`}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
          {favorited ? 'Favorit' : 'Simpan Favorit'}
        </button>

        {meal.strYoutube && (
          <a
            href={meal.strYoutube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm bg-white border border-stone-200 text-stone-600 hover:border-red-300 hover:text-red-600 transition-all"
          >
            <Youtube className="w-4 h-4" /> Tonton Video
          </a>
        )}

        {meal.strSource && (
          <a
            href={meal.strSource}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm bg-white border border-stone-200 text-stone-600 hover:border-stone-400 transition-all"
          >
            <ExternalLink className="w-4 h-4" /> Sumber
          </a>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
        {/* Ingredients */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-stone-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center text-sm">1</span>
            Bahan-bahan
          </h2>
          <ul className="bg-white rounded-2xl border border-stone-100 divide-y divide-stone-100">
            {ingredients.map((item, i) => (
              <li key={i} className="flex items-start gap-3 px-4 py-3 text-sm">
                <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                <span className="text-stone-700">
                  <span className="font-medium">{item.ingredient}</span>
                  {item.measure && <span className="text-stone-400"> — {item.measure}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="lg:col-span-3">
          <h2 className="text-lg font-semibold text-stone-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center text-sm">2</span>
            Cara Memasak
          </h2>
          <div className="space-y-4">
            {steps.length > 0 ? (
              steps.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <span className="shrink-0 w-7 h-7 bg-stone-100 text-stone-500 rounded-full flex items-center justify-center text-xs font-semibold mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-stone-600 leading-relaxed text-sm sm:text-base">{step}</p>
                </div>
              ))
            ) : (
              <p className="text-stone-600 leading-relaxed whitespace-pre-line">{meal.strInstructions}</p>
            )}
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="border-t border-stone-200 pt-10">
        <h2 className="text-lg font-semibold text-stone-900 mb-6 flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-orange-500" />
          Komentar ({getCommentCount(meal.idMeal)})
        </h2>

        {/* Comment form */}
        <form onSubmit={handleComment} className="mb-8">
          <div className="flex gap-3">
            <div className="w-9 h-9 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Tulis komentar atau pengalaman memasakmu..."
                rows={3}
                className="w-full px-4 py-3 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-400 resize-none"
              />
              {commentError && (
                <p className="text-red-500 text-xs mt-1">{commentError}</p>
              )}
              <button
                type="submit"
                className="mt-2 inline-flex items-center gap-2 px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <Send className="w-3.5 h-3.5" /> Kirim
              </button>
            </div>
          </div>
        </form>

        {/* Comment list */}
        {comments.length === 0 ? (
          <p className="text-center text-stone-400 text-sm py-8">
            Belum ada komentar. Jadilah yang pertama!
          </p>
        ) : (
          <div className="space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="flex gap-3 bg-white rounded-xl border border-stone-100 p-4">
                <div className="w-9 h-9 bg-stone-100 text-stone-500 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                  {c.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm text-stone-800">{c.name}</span>
                    <span className="text-xs text-stone-400">{formatDate(c.date)}</span>
                    {c.editedAt && (
                      <span className="text-xs text-stone-300">· diedit</span>
                    )}
                  </div>
                  {editingId === c.id ? (
                    <div>
                      <textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400/50 resize-none"
                        autoFocus
                      />
                      {editError && <p className="text-red-500 text-xs mt-1">{editError}</p>}
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => {
                            setEditError('');
                            const r = editComment(meal.idMeal, c.id, editText);
                            if (r.success) { setEditingId(null); setEditText(''); }
                            else setEditError(r.message);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-orange-500 text-white text-xs font-medium rounded-lg"
                        >
                          <Check className="w-3 h-3" /> Simpan
                        </button>
                        <button
                          onClick={() => { setEditingId(null); setEditText(''); setEditError(''); }}
                          className="inline-flex items-center gap-1 px-3 py-1 text-stone-600 hover:bg-stone-100 text-xs font-medium rounded-lg"
                        >
                          <X className="w-3 h-3" /> Batal
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-stone-600 leading-relaxed">{c.text}</p>
                  )}
                </div>
                {user?.id === c.userId && editingId !== c.id && (
                  <div className="flex flex-col gap-1 shrink-0">
                    <button
                      onClick={() => { setEditingId(c.id); setEditText(c.text); setEditError(''); }}
                      className="text-stone-300 hover:text-orange-500 transition-colors"
                      title="Edit komentar"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteComment(meal.idMeal, c.id)}
                      className="text-stone-300 hover:text-red-500 transition-colors"
                      title="Hapus komentar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetail;
