import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate('/recipes');
  };

  return (
    <div className="relative min-h-[calc(100vh-200px)] overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-blue-50"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>

      <div className="relative z-10">
        <div className="text-center max-w-4xl mx-auto py-20">
          {/* Logo */}
          <div className="inline-block mb-8 animate-float">
            <div className="w-32 h-32 bg-gradient-to-br from-red-500 via-orange-500 to-blue-500 rounded-3xl flex items-center justify-center shadow-2xl">
              <span className="text-6xl">🍳</span>
            </div>
          </div>

          {/* Main Content */}
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              CookRecipe
            </span>
          </h1>
          
          <h2 className="text-2xl sm:text-3xl text-gray-700 mb-8">
            Resep <span className="font-semibold text-red-600">Kreasi</span> Masakan{' '}
            <span className="font-semibold text-blue-600">Lezat</span> untuk Keluarga Indonesia
          </h2>
          
          <p className="text-lg sm:text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto">
            Jelajahi ribuan resep masakan dari seluruh dunia. Temukan resep yang tidak hanya enak 
            tetapi juga sehat, bergizi, dan sesuai dengan prinsip.
          </p>

          {/* CTA Button */}
          <button
            onClick={handleExplore}
            className="group bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold text-lg px-12 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
          >
            <span className="relative z-10">🚀 Jelajahi Resep</span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
          </button>

          {/* Features */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl text-center border border-white/20">
              <div className="text-4xl mb-4">👨‍🍳</div>
              <h3 className="font-bold text-gray-800 mb-2">Resep Lengkap</h3>
              <p className="text-gray-600">Bahan & cara memasak detail</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl text-center border border-white/20">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="font-bold text-gray-800 mb-2">Simpan Favorit</h3>
              <p className="text-gray-600">Koleksi resep kesukaan</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl text-center border border-white/20">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="font-bold text-gray-800 mb-2">Diskusi</h3>
              <p className="text-gray-600">Bagikan pengalaman memasak</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;