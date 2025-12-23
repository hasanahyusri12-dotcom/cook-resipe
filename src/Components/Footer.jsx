import React from 'react';
import { Link } from 'react-router-dom';
import {  Utensils } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-24 pb-12 px-6 border-t border-white/5 overflow-hidden">
      {/* Efek Garis Glow Hijau di Atas Footer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full  from-transparent via-emerald-500/40 to-transparent shadow-[0_0_15px_rgba(16,185,129,0.3)]"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          
          {/* KOLOM 1: BRAND & DESCRIPTION */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500 p-2 rounded-xl">
                <Utensils size={20} className="text-black" />
              </div>
              <Link to="/" className="text-white font-black tracking-tighter text-3xl italic uppercase inline-block">
                RESEP <span className="text-emerald-500 text-4xl">Y&H</span>
              </Link>
            </div>
            
            <p className="text-white/60 text-sm font-medium leading-relaxed max-w-sm italic">
              "Eksplorasi cita rasa dunia melalui resep pilihan yang dikurasi khusus untuk dapur modern Anda. Temukan kelezatan premium di setiap masakan."
            </p>
            
            <div className="pt-2">
              <div className="inline-block px-6 py-3 border border-emerald-500/20 bg-emerald-500/5 rounded-2xl">
                <p className="text-[11px] font-black tracking-[0.4em] text-emerald-400 uppercase">
                  Modern Cooking Experience
                </p>
              </div>
            </div>
          </div>

          {/* KOLOM 2: NAVIGASI INTERNAL */}
          <div className="space-y-8 md:pl-10">
            <h4 className="text-[13px] font-black tracking-[0.4em] uppercase text-emerald-500">Navigation</h4>
            <ul className="space-y-5">
              {[
                { name: 'Home', path: '/' },
                { name: 'Recipes', path: '/recipes' },
                { name: 'Favorites', path: '/favorites' },
                { name: 'Profile', path: '/profile' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-[13px] font-bold tracking-widest uppercase text-white/50 hover:text-white flex items-center gap-3 group transition-all">
                    <div className="w-0 group-hover:w-4 h-px bg-emerald-500 transition-all duration-300"></div>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* KOLOM 3: KATEGORI */}
          <div className="space-y-8 md:pl-10">
            <h4 className="text-[13px] font-black tracking-[0.4em] uppercase text-emerald-500">Categories</h4>
            <ul className="space-y-5">
              {['Main Course', 'Desserts', 'Beverages', 'Appetizers'].map((category) => (
                <li key={category}>
                  <Link to="/recipes" className="text-[13px] font-bold tracking-widest uppercase text-white/50 hover:text-white hover:translate-x-2 transition-all block">
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[11px] font-bold tracking-[0.5em] text-white/20 uppercase">
            © 2025 <span className="text-white/40 font-black">RESEP Y&H</span> — ALL RIGHTS RESERVED
          </p>
          <div className="flex gap-10 text-[11px] font-bold tracking-[0.2em] text-white/20 uppercase">
            <Link to="/" className="hover:text-emerald-500 transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-emerald-500 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}