import { useContext } from 'react';
import { RecipeContext } from '../Context/RecipeContext';
import { Trash2, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Favorites() {
  const { favorites, toggleFavorite } = useContext(RecipeContext);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      
      {/* 1. BACKGROUND PAGE */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070" 
          className="w-full h-full object-cover opacity-50 blur-[2px] scale-105" 
          alt="bg-favorite" 
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-linear-to-b from-black via-transparent to-black"></div>
      </div>

      <div className="relative z-10 pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-12">
          <div className="w-2 h-10 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
          <h1 className="text-5xl md:text-6xl font-black italic uppercase tracking-tighter  drop-shadow-lg">
            FAVORIT SAYA
          </h1>
        </div>

        {/* LOGIKA JIKA KOSONG */}
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-40 border border-white/10 bg-black/30 backdrop-blur-md rounded-[3rem]">
            <Heart size={60} className="text-white/20 mb-6" />
            <p className="text-white/50 font-black tracking-[0.3em] text-[10px] mb-8 uppercase">Belum ada resep favorit</p>
            <Link to="/recipes" className="bg-emerald-500 text-black px-8 py-3 rounded-full font-black text-[10px] tracking-widest hover:scale-105 transition-transform">
              CARI RESEP
            </Link>
          </div>
        ) : (
          /* GRID KARTU */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {favorites.map((meal) => (
              <div 
                key={meal.idMeal} 
                // UBAH DISINI: bg-black/30 (Sangat Transparan) + backdrop-blur-md (Efek Kaca)
                className="group relative bg-black/30 backdrop-blur-md border border-white/10 rounded-[2.5rem] overflow-hidden hover:bg-black/50 hover:border-emerald-500/50 transition-all duration-500 shadow-xl"
              >
                {/* GAMBAR RESEP */}
                <Link to={`/recipe/${meal.idMeal}`} className="block h-48 overflow-hidden relative">
                  <img 
                    src={meal.strMealThumb} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
                    alt={meal.strMeal} 
                  />
                  {/* Overlay gradasi tipis di gambar supaya menyatu dengan kaca bawah */}
                  <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/60"></div>
                </Link>

                {/* INFO KARTU (Transparan mengikuti parent) */}
                <div className="p-6">
                  <h3 className="text-xs font-black uppercase tracking-wider mb-4 truncate text-white drop-shadow-md">
                    {meal.strMeal}
                  </h3>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/20">
                      {meal.strArea || 'Resep'}
                    </span>
                    
                    {/* TOMBOL DELETE */}
                    <button 
                      onClick={() => toggleFavorite(meal)}
                      className="p-2 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-lg border border-red-500/10"
                      title="Hapus dari Favorit"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}