// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';
import Favorites from './pages/Favorites';
import MyComments from './pages/MyComments';
import './App.css';

function App() {
  return (
    <Router>
      {/* MainLayout sudah bungkus AuthProvider, FavoriteProvider, InteractionProvider + Navbar + footer */}
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/my-comments" element={<MyComments />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
