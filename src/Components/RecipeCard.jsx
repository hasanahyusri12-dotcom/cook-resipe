import  { useContext, useState } from 'react';
import { RecipeContext } from '../Context/RecipeContext'; 
import { Heart, MessageSquare, Trash2, Send, X, Bookmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RecipeCard({ recipe }) {
  const navigate = useNavigate();
  const { favorites, interactions, toggleFavorite, toggleLike, addComment, deleteComment } = useContext(RecipeContext);
  const [commentText, setCommentText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false); 

  const currentInteractions = interactions[recipe.idMeal] || { likes: 0, comments: [], likedByUsers: [] };
  const isFavorite = favorites.some(f => f.idMeal === recipe.idMeal);

  const profile = JSON.parse(localStorage.getItem('userProfile') || '{}');
  const activeUser = profile.name || null;

  const isLikedByMe = currentInteractions.likedByUsers?.includes('guest_device');

  const goToDetail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/recipe/${recipe.idMeal}`); 
  };

  return (
    <>
      <div className="group relative bg-white/3 border border-white/10 rounded-[2.5rem] overflow-hidden transition-all duration-500 shadow-2xl backdrop-blur-sm">
        
        {/* IMAGE SECTION */}
        <div className="relative h-56 overflow-hidden cursor-pointer" onClick={goToDetail}>
          <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
            <span className="text-white font-black italic uppercase text-[10px] tracking-[0.3em] border border-white/20 px-4 py-2 rounded-full backdrop-blur-md">VIEW DETAIL</span>
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); if(!activeUser) return navigate('/login'); toggleFavorite(recipe); }}
            className={`absolute top-5 right-5 p-3 rounded-2xl backdrop-blur-md border z-20 transition-all ${isFavorite ? 'bg-emerald-500 border-emerald-500 text-black shadow-lg' : 'bg-black/20 border-white/20 text-white/40'}`}
          >
            <Bookmark size={20} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>

        {/* CONTENT SECTION */}
        <div className="p-6 space-y-5">
          <div className="flex justify-between items-center">
            <h3 className="text-white font-black italic uppercase text-sm truncate w-32">{recipe.strMeal}</h3>
            
            <div className="flex items-center gap-5"> 
              {/* SEKARANG SIAPA SAJA BISA BUKA MODAL KOMEN */}
              <button 
                onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }} 
                className="flex items-center gap-2 text-white/70 hover:text-emerald-400 transition-colors group/icon"
              >
                <MessageSquare size={22} className="group-hover/icon:drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                <span className="text-[14px] font-black">{currentInteractions.comments.length}</span>
              </button>
              
              <button 
                onClick={(e) => { e.stopPropagation(); toggleLike(recipe.idMeal); }}
                className={`flex items-center gap-2 transition-all active:scale-125 ${isLikedByMe ? 'text-red-500' : 'text-white/70'}`}
              >
                <Heart size={22} fill={isLikedByMe ? "currentColor" : "none"} strokeWidth={2.5} className={isLikedByMe ? "drop-shadow-[0_0_10px_rgba(239,68,68,0.6)]" : ""} />
                <span className="text-[14px] font-black">{currentInteractions.likes}</span>
              </button>
            </div>
          </div>
          <p className="text-emerald-500/60 text-[9px] font-black uppercase tracking-[0.3em]">● {recipe.strArea}</p>
        </div>
      </div>

      {/* MODAL KOMENTAR */}
      {isModalOpen && (
        <div className="fixed inset-0 z-9999 flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-[3.5rem] p-8 shadow-2xl flex flex-col max-h-[85vh]">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-emerald-500 font-black italic uppercase text-xl">Comments</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-white/20 hover:text-white"><X size={24} /></button>
            </div>
            
            {/* List komentar bisa dilihat siapa saja */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {currentInteractions.comments.length > 0 ? (
                currentInteractions.comments.map((c) => (
                  <div key={c.id} className="bg-white/5 p-5 rounded-4xl flex justify-between items-start border border-white/5">
                    <div>
                      <p className="text-emerald-500 font-black uppercase text-[10px] mb-1">{c.user}</p>
                      <p className="text-white/80 text-sm font-medium leading-relaxed">{c.text}</p>
                    </div>
                    {activeUser === c.user && (
                      <button onClick={() => deleteComment(recipe.idMeal, c.id, c.user)} className="text-white/10 hover:text-red-500 p-2"><Trash2 size={16} /></button>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-10 opacity-20 italic font-bold">No comments yet...</div>
              )}
            </div>

            {/* LOGIKA FORM KOMENTAR: Hanya muncul jika Login */}
            {activeUser ? (
              <form onSubmit={(e) => { e.preventDefault(); if(commentText.trim()) { addComment(recipe.idMeal, commentText); setCommentText(""); } }} className="mt-8 relative">
                <input 
                  type="text" 
                  placeholder="Write a comment..." 
                  value={commentText} 
                  onChange={(e) => setCommentText(e.target.value)} 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-6 pr-16 text-sm text-white outline-none focus:border-emerald-500" 
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 bg-emerald-500 p-3 rounded-xl text-black active:scale-90"><Send size={18} /></button>
              </form>
            ) : (
              <div 
                onClick={() => navigate('/login')}
                className="mt-8 p-5 bg-white/5 border border-white/10 border-dashed rounded-2xl text-center cursor-pointer hover:bg-white/10 transition-all"
              >
                <p className="text-white/40 text-sm font-bold uppercase tracking-widest">
                  Join Yuk Biar Bisa Berkomentar !
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}