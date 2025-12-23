import React from "react";
import { Link, useLocation } from "react-router-dom";
import { User, UtensilsCrossed, Home, BookOpen, Bookmark } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const isLogin = localStorage.getItem("isLogin") === "true";

  const navLinks = [
    { name: "RUMAH", path: "/", icon: <Home size={22} /> },
    { name: "MENU", path: "/recipes", icon: <BookOpen size={22} /> },
    { name: "FAVORIT", path: "/favorites", icon: <Bookmark size={22} /> }, 
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-2xl border-b border-white/10 px-8 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* LOGO UTAMA */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center rotate-3 group-hover:rotate-12 transition-all duration-300 shadow-[0_0_30px_rgba(16,185,129,0.5)]">
            <UtensilsCrossed size={26} className="text-black" />
          </div>
          <span className="text-white font-black italic text-3xl tracking-tighter uppercase ml-2">RESEP Y&H</span>
        </Link>

        {/* MENU TENGAH DENGAN FONT BESAR & IKON */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 text-[16px] font-black tracking-[0.2em] transition-all duration-300 hover:text-emerald-500 hover:scale-105 ${
                location.pathname === link.path ? "text-emerald-500 underline  decoration-4" : "text-white/60"
              }`}
            >
              {/* Ikon Menu */}
              <span className={location.pathname === link.path ? "text-emerald-500 shadow-emerald-500/50 drop-shadow-lg" : "text-white/40"}>{link.icon}</span>
              {link.name}
            </Link>
          ))}
        </div>

        {/* IKON PROFIL BULAT (PENGGANTI TOMBOL SIGN IN) */}
        <div className="flex items-center">
          <Link
            to="/profile"
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 border-4 
              ${isLogin ? "bg-emerald-500 border-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.4)]" : "bg-white/5 border-white/10 hover:border-emerald-500"}`}
          >
            <User size={32} className={isLogin ? "text-black" : "text-white/40"} />
          </Link>
        </div>
      </div>
    </nav>
  );
}
