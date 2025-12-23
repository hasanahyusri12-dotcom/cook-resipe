import React from 'react';
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <header
      className="w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 relative"
      style={{
        backgroundImage: "url('https://thumbs.dreamstime.com/b/tasty-burger-cheese-brie-blue-mozzarella-tomatoes-arugula-slate-black-background-close-up-183876173.jpg')", 
      }}
    >
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative z-10 w-[24rem] h-96 md:w-lg md:h-128 rounded-full overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.9)] border-8 border-white/10 flex items-center justify-center">
        
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://i0.wp.com/digital-photography-school.com/wp-content/uploads/2024/03/dark-food-photography-100.jpg?fit=1500%2C1000&ssl=1')", 
          }}
        ></div>

        <div className="absolute inset-0 bg-black/60 backdrop-blur-[3px]"></div>

        <div className="relative z-20 w-full flex flex-col items-center text-center px-12 md:px-16">
          
          <span className="mb-4 px-5 py-1.5 text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em] rounded-full bg-emerald-500 text-black">
            Premium Recipe Access
          </span>

          <h1 className="text-4xl md:text-6xl font-black italic leading-[0.9] mb-4 uppercase tracking-tighter text-white">
            CRAVE THE <br /> 
            <span className="text-emerald-500">FLAVOR</span>
          </h1>

          <p className="mb-8 text-[10px] md:text-[12px] font-bold opacity-80 leading-relaxed uppercase tracking-[0.2em] max-w-xs">
            Temukan rahasia masakan lezat dan berkelas untuk dapur modern Anda
          </p>
          
          <button
            onClick={() => navigate("/recipes")}
            className="px-8 py-3.5 bg-white text-black font-black italic uppercase text-[11px] tracking-[0.3em] rounded-full hover:bg-emerald-500 hover:text-white transition-all transform active:scale-95 shadow-xl flex items-center gap-2"
          >
            LET'S COOK <span>→</span>
          </button>
        </div>
      </div>
    </header>
  );
}