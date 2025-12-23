/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useEffect, useMemo } from 'react';

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [interactions, setInteractions] = useState(() => {
    const saved = localStorage.getItem('recipe_interactions');
    return saved ? JSON.parse(saved) : {};
  });

  const getActiveUser = () => {
    const profile = localStorage.getItem('userProfile');
    return profile ? JSON.parse(profile).name : null;
  };

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=')
      .then(res => res.json())
      .then(data => setRecipes(data.meals || []));
  }, []);

  useEffect(() => {
    const syncUserStats = () => {
      const name = getActiveUser();
      if (name) {
        const allFavs = JSON.parse(localStorage.getItem('all_users_favorites') || '{}');
        setFavorites(allFavs[name] || []);
      } else {
        setFavorites([]);
      }
    };
    syncUserStats();
    window.addEventListener('storage', syncUserStats);
    return () => window.removeEventListener('storage', syncUserStats);
  }, []);

  useEffect(() => {
    localStorage.setItem('recipe_interactions', JSON.stringify(interactions));
  }, [interactions]);

  const toggleFavorite = (meal) => {
    const name = getActiveUser();
    if (!name) return alert("Silakan Login dulu!");
    const allFavs = JSON.parse(localStorage.getItem('all_users_favorites') || '{}');
    const myFavs = allFavs[name] || [];
    const isExist = myFavs.find((f) => f.idMeal === meal.idMeal);
    const newMyFavs = isExist ? myFavs.filter((f) => f.idMeal !== meal.idMeal) : [...myFavs, meal];
    allFavs[name] = newMyFavs;
    localStorage.setItem('all_users_favorites', JSON.stringify(allFavs));
    setFavorites(newMyFavs);
  };

  // LOGIKA LIKE TANPA LOGIN
  const toggleLike = (recipeId) => {
    setInteractions((prev) => {
      const current = prev[recipeId] || { likes: 0, likedByUsers: [], comments: [] };
      const likedUsers = current.likedByUsers || [];
      const isAlreadyLiked = likedUsers.includes('guest_device');
      
      const newLikedByUsers = isAlreadyLiked 
        ? likedUsers.filter(u => u !== 'guest_device') 
        : [...likedUsers, 'guest_device'];

      return { 
        ...prev, 
        [recipeId]: { 
          ...current, 
          likes: newLikedByUsers.length, 
          likedByUsers: newLikedByUsers 
        } 
      };
    });
  };

  const addComment = (recipeId, text) => {
    const name = getActiveUser();
    if (!name) return alert("Silakan Login dulu!");
    setInteractions((prev) => {
      const current = prev[recipeId] || { likes: 0, likedByUsers: [], comments: [] };
      const newComment = { id: Date.now(), user: name, text, date: new Date().toLocaleDateString() };
      return { ...prev, [recipeId]: { ...current, comments: [...(current.comments || []), newComment] } };
    });
  };

  const deleteComment = (recipeId, commentId, commentUser) => {
    const name = getActiveUser();
    if (name !== commentUser) return alert("Gak bisa hapus komen orang!");
    setInteractions(prev => {
      const current = prev[recipeId];
      if (!current) return prev;
      return { ...prev, [recipeId]: { ...current, comments: current.comments.filter(c => c.id !== commentId) } };
    });
  };

  const value = useMemo(() => ({ 
    recipes, favorites, interactions, toggleFavorite, toggleLike, addComment, deleteComment
  }), [recipes, favorites, interactions]);

  return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>;
};