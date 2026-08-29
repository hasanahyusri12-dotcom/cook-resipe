import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ThumbsUp, MessageCircle, MapPin, Lock } from 'lucide-react';
import { useFavorites } from '../context/FavoriteContext';
import { useInteraction } from '../context/useInteraction';
import { useAuth } from '../context/useAuth';

const RecipeCard = ({ meal }) => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { toggleLike, getLikeCount, hasLiked, getCommentCount } = useInteraction();

  const favorited = isFavorite(meal.idMeal);
  const liked = hasLiked(meal.idMeal);
  const likeCount = getLikeCount(meal.idMeal);
  const commentCount = getCommentCount(meal.idMeal);

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLike(meal.idMeal);
  };

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    toggleFavorite(meal);
  };

  const handleCardClick = (e) => {
    if (!isLoggedIn) {
      e.preventDefault();
      navigate('/login');
    }
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-stone-100 card-hover animate-fade-in-up">
      {/* Image */}
      <Link
        to={isLoggedIn ? `/recipe/${meal.idMeal}` : '/login'}
        onClick={handleCardClick}
        className="block relative aspect-[4/3] overflow-hidden bg-stone-100"
      >
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {!isLoggedIn && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-stone-700">
              <Lock className="w-3.5 h-3.5" /> Login untuk lihat
            </span>
          </div>
        )}

        {/* Favorite button di pojok kanan atas — terpisah dari like */}
        <button
          onClick={handleFavorite}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all shadow-sm ${
            favorited
              ? 'bg-orange-500 text-white'
              : 'bg-white/90 text-stone-400 hover:text-orange-500 hover:bg-white'
          }`}
          title={isLoggedIn ? (favorited ? 'Hapus dari favorit' : 'Simpan ke favorit') : 'Login untuk favorit'}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
        </button>

        {meal.strCategory && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-stone-700 rounded-full">
            {meal.strCategory}
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link
          to={isLoggedIn ? `/recipe/${meal.idMeal}` : '/login'}
          onClick={handleCardClick}
        >
          <h3 className="font-semibold text-stone-900 line-clamp-2 group-hover:text-orange-600 transition-colors leading-snug mb-1.5">
            {meal.strMeal}
          </h3>
        </Link>

        {meal.strArea && (
          <p className="flex items-center gap-1 text-xs text-stone-500 mb-3">
            <MapPin className="w-3.5 h-3.5" />
            {meal.strArea}
          </p>
        )}

        {/* Stats bar: Like count + Comment count — selalu tampil angkanya */}
        <div className="flex items-center gap-3 pt-2.5 border-t border-stone-100">
          {/* LIKE — terpisah dari favorite */}
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              liked
                ? 'text-blue-600 bg-blue-50'
                : 'text-stone-500 hover:bg-stone-50 hover:text-blue-600'
            }`}
            title={liked ? 'Batal like' : 'Like resep ini'}
          >
            <ThumbsUp className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
            <span>{likeCount}</span>
          </button>

          {/* COMMENT count */}
          <Link
            to={isLoggedIn ? `/recipe/${meal.idMeal}` : '/login'}
            onClick={handleCardClick}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-500 hover:bg-stone-50 hover:text-stone-700 transition-colors"
            title="Lihat komentar"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{commentCount}</span>
          </Link>

          {/* Favorite status text di kanan (opsional, biar jelas) */}
          {favorited && (
            <span className="ml-auto flex items-center gap-1 text-[11px] font-medium text-orange-500">
              <Heart className="w-3 h-3 fill-current" />
              Favorit
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
