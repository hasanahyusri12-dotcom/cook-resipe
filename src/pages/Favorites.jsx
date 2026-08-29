// src/pages/Favorites.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, BookOpen } from 'lucide-react';
import { useFavorites } from '../context/useFavorites';
import RecipeCard from '../components/RecipeCard';

const Favorites = () => {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 flex items-center gap-2">
            <Heart className="w-7 h-7 text-orange-500 fill-current" />
            Resep Favorit
          </h1>
          <p className="text-stone-500 mt-1 text-sm">
            {favorites.length === 0
              ? 'Belum ada resep favorit'
              : `${favorites.length} resep tersimpan`}
          </p>
        </div>

        {favorites.length > 0 && (
          <button
            onClick={() => {
              if (confirm('Hapus semua resep favorit?')) clearFavorites();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors self-start sm:self-auto"
          >
            <Trash2 className="w-4 h-4" />
            Hapus Semua
          </button>
        )}
      </div>

      {/* Empty state */}
      {favorites.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-stone-100">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-50 rounded-2xl mb-4">
            <Heart className="w-7 h-7 text-orange-400" />
          </div>
          <h3 className="text-xl font-semibold text-stone-800 mb-2">Belum ada favorit</h3>
          <p className="text-stone-500 mb-6 max-w-sm mx-auto">
            Resep yang kamu simpan lewat ikon hati akan muncul di sini.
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
