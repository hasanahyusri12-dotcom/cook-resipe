import React, { useState, createContext, useContext } from 'react';
import { useAuth } from './useAuth';

export const FavoriteContext = createContext();

function loadFavoritesFor(user) {
  if (!user) return [];
  try {
    const raw = localStorage.getItem(`cookrecipe-favorites-${user.id}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export const FavoriteProvider = ({ children }) => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState(() => loadFavoritesFor(user));

  const [trackedUserId, setTrackedUserId] = useState(user?.id ?? null);
  if ((user?.id ?? null) !== trackedUserId) {
    setTrackedUserId(user?.id ?? null);
    setFavorites(loadFavoritesFor(user));
  }

  const persist = (list) => {
    if (!user) return;
    try {
      localStorage.setItem(`cookrecipe-favorites-${user.id}`, JSON.stringify(list));
    } catch (e) {
      console.warn('Gagal simpan favorit:', e);
    }
  };

  const toggleFavorite = (meal) => {
    if (!user) return { success: false, message: 'Login dulu untuk simpan favorit' };

    setFavorites((prev) => {
      const exists = prev.some((f) => f.idMeal === meal.idMeal);
      const updated = exists
        ? prev.filter((f) => f.idMeal !== meal.idMeal)
        : [...prev, meal];
      persist(updated);
      return updated;
    });
    return { success: true };
  };

  const isFavorite = (mealId) => favorites.some((f) => f.idMeal === mealId);

  const clearFavorites = () => {
    setFavorites([]);
    if (user) {
      try {
        localStorage.removeItem(`cookrecipe-favorites-${user.id}`);
      } catch { /* ignore */ }
    }
  };

  return (
    <FavoriteContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        clearFavorites,
        favoritesCount: favorites.length,
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoriteContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoriteProvider');
  }
  return context;
};