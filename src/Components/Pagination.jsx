import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-16 flex justify-center items-center gap-4">
      {/* Tombol Previous */}
      <button 
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))} 
        disabled={currentPage === 1} 
        className="p-2 rounded-xl bg-white/10 border border-white/20 text-white disabled:opacity-20 hover:bg-emerald-500/50 transition-all"
      >
        <ChevronLeft size={20}/>
      </button>

      {/* Daftar Nomor Halaman */}
      <div className="flex gap-2">
        {[...Array(totalPages)].map((_, i) => (
          <button 
            key={i + 1} 
            onClick={() => onPageChange(i + 1)} 
            className={`w-10 h-10 rounded-xl font-bold text-xs transition-all border ${
              currentPage === i + 1 
                ? "bg-emerald-500 border-emerald-400 text-white shadow-lg shadow-emerald-500/30" 
                : "bg-white/5 border-white/20 text-white/40 hover:text-white"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Tombol Next */}
      <button 
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))} 
        disabled={currentPage === totalPages} 
        className="p-2 rounded-xl bg-white/10 border border-white/20 text-white disabled:opacity-20 hover:bg-emerald-500/50 transition-all"
      >
        <ChevronRight size={20}/>
      </button>
    </div>
  );
}