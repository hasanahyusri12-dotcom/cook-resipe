import React from 'react';
import Navbar from '../components/Navbar';
import { AuthProvider } from '../context/AuthContext';
import { FavoriteProvider } from '../context/FavoriteContext';
import { InteractionProvider } from '../context/InteractionContext';

const MainLayout = ({ children }) => {
  return (
    <AuthProvider>
      <FavoriteProvider>
        <InteractionProvider>
          <div className="min-h-screen flex flex-col bg-stone-50">
            <Navbar />
            <main className="flex-1 px-4 sm:px-6 py-8">
              {children}
            </main>
            <footer className="border-t border-stone-200 bg-white py-8 mt-auto">
              <div className="max-w-6xl mx-auto px-4 text-center">
                <p className="font-semibold text-stone-800 mb-1">
                  Cook<span className="text-orange-500">Recipe</span>
                </p>
                <p className="text-sm text-stone-500">
                  Resep Kreasi Masakan · kaayusri
                </p>
                <p className="text-xs text-stone-400 mt-2">
                  © 2024 · All rights reserved.
                </p>
              </div>
            </footer>
          </div>
        </InteractionProvider>
      </FavoriteProvider>
    </AuthProvider>
  );
};

export default MainLayout;