import { useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { RecipeContext } from '../Context/RecipeContext'; 
import { ChevronLeft, ListChecks, Utensils, Lock } from 'lucide-react';

export default function Detail() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const { recipes } = useContext(RecipeContext);

  // CEK LOGIN: Ambil data dari localStorage
  const userProfile = JSON.parse(localStorage.getItem('userProfile') || 'null');
  const isLoggedIn = !!userProfile;

  const recipe = recipes.find(r => r.idMeal === id);

  if (!recipe) return (
    <div className="min-h-screen flex items-center justify-center bg-black text-emerald-400 font-black uppercase tracking-[0.5em] text-2xl">
      LOADING...
    </div>
  );

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = recipe[`strIngredient${i}`];
    const msr = recipe[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push(`${msr} ${ing}`);
  }

  return (
    <div className="relative min-h-screen bg-black text-white p-6 pt-36 pb-24 flex flex-col items-center overflow-x-hidden">
      
      {/* 1. BACKGROUND HALAMAN */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${recipe.strMealThumb})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: '0.2', 
          filter: 'blur(8px)'
        }}
      ></div>
      <div className="fixed inset-0 z-0  from-black via-black/40 to-black"></div>

      {/* 3. KONTEN UTAMA */}
      <div className="relative z-10 w-full max-w-3xl">
        
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-white/50 hover:text-emerald-400 transition-all font-black uppercase text-sm tracking-[0.3em] mb-10 group"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform"/> BACK
        </button>

        <div className="bg-[#0f0f0f]/80 border border-white/20 rounded-[3rem] overflow-hidden backdrop-blur-3xl shadow-2xl">
          
          {/* HEADER FOTO */}
          <div className="relative h-100 w-full">
            <img src={recipe.strMealThumb} className="w-full h-full object-cover" alt={recipe.strMeal} />
            <div className="absolute inset-0 bg-linear-to-t from-[#0f0f0f] to-transparent"></div>
            <div className="absolute bottom-10 left-10 right-10">
              <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9] mb-4">
                {recipe.strMeal}
              </h1>
              <p className="text-emerald-500 font-black text-xs tracking-[0.4em]">{recipe.strCategory} ● {recipe.strArea}</p>
            </div>
          </div>

          <div className="p-10 md:p-14 space-y-16">
            
            {/* SECTION BAHAN (Bisa dilihat siapa saja) */}
            <div>
              <h3 className="text-white/40 font-black italic uppercase text-lg mb-8 flex items-center gap-3 tracking-[0.2em]">
                <ListChecks size={24} /> INGREDIENTS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5">
                {ingredients.map((item, idx) => (
                  <div key={idx} className="text-white text-lg font-medium flex items-start gap-4 border-b border-white/10 pb-4">
                    <span className="text-emerald-500">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION METHOD (DIKUNCI KALAU BELUM LOGIN) */}
            <div className="relative">
              <h3 className="text-white/40 font-black italic uppercase text-lg mb-8 flex items-center gap-3 tracking-[0.2em]">
                <Utensils size={24} /> COOKING METHOD
              </h3>

              {isLoggedIn ? (
                // JIKA SUDAH LOGIN: Tampilkan Step
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                  {recipe.strInstructions
                    .split('\r\n')
                    .filter(s => s.trim().length > 0)
                    .map((step, idx) => (
                      <div key={idx} className="flex gap-8 group">
                        <span className="text-emerald-500 font-black text-4xl">
                          {(idx + 1).toString().padStart(2, '0')}
                        </span>
                        <p className="text-white/90 text-lg leading-relaxed font-medium pt-1">
                          {step}
                        </p>
                      </div>
                    ))}
                </div>
              ) : (
                // JIKA BELUM LOGIN: Tampilkan Overlay Terkunci
                <div className="relative py-10 px-6  border-2 border-dashed border-white/10 bg-white/2 flex flex-col items-center text-center">
                  <div className="bg-emerald-500 text-black p-5 rounded-full mb-6 shadow-lg shadow-emerald-500/20">
                    <Lock size={32} strokeWidth={3} />
                  </div>
                  <h4 className="text-2xl font-black italic uppercase mb-3">Secret Recipe Locked</h4>
                  <p className="text-white/40 font-medium mb-8 max-w-xs">
                    Please log in to your kitchen account to view the full cooking instructions.
                  </p>
                  <Link 
                    to="/login" 
                    className="bg-white text-black font-black uppercase italic px-10 py-4 rounded-2xl hover:bg-emerald-500 transition-all active:scale-95 shadow-xl shadow-white/5"
                  >
                    LOGIN TO VIEW STEPS
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}