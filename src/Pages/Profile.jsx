import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, LogOut, Edit3, AlignLeft, Check, X, LogIn, Heart } from 'lucide-react';

const BackgroundFoto = ({ url }) => (
  <>
    <div 
      className="absolute inset-0 w-full h-full"
      style={{
        backgroundImage: `url('${url}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        opacity: '0.6', 
      }}
    />
    {/* Overlay gradasi agar background menyatu */}
    <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/40 to-black/80" />
  </>
);

export default function Profile() {
  const navigate = useNavigate();

  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : null;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(userProfile?.name || "");
  const [tempBio, setTempBio] = useState(userProfile?.bio || "Love cooking and exploring new flavors.");

  const handleSaveProfile = () => {
    if (!tempName.trim()) return alert("Nama jangan kosong dong Mang!");
    const updatedProfile = { ...userProfile, name: tempName, bio: tempBio };
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    setUserProfile(updatedProfile);
    setIsEditing(false);
  };

  // LOGIKA LOGOUT: Hapus data dan lempar ke Home
  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    localStorage.removeItem('isLoggedIn'); // Pastikan status login juga dihapus
    setUserProfile(null); 
    
    // Navigasi ke halaman utama (Home)
    navigate('/'); 
    
    // Refresh agar Navbar & State Global sinkron kembali
    window.location.reload();
  };

  return (
    <div className="relative min-h-screen text-white p-6 pt-40 pb-20 flex flex-col items-center justify-center overflow-hidden bg-black">
      
      {/* BACKGROUND FOTO */}
      {!userProfile ? (
        <BackgroundFoto url="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070" />
      ) : (
        <BackgroundFoto url="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070" />
      )}

      {/* --- CARD TRANSPARAN (Glassmorphism) --- */}
      <div className="relative z-10 w-full max-w-xl bg-white/5 border border-white/10 rounded-[3.5rem] p-10 md:p-16 shadow-[0_8px_32px_0_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-500">
        
        {!userProfile ? (
          // TAMPILAN GUEST (BELUM LOGIN)
          <div className="flex flex-col items-center text-center">
            <div className="bg-emerald-500 text-black p-8 rounded-full mb-8 shadow-lg shadow-emerald-500/20">
              <Heart size={48} fill="currentColor" />
            </div>
            <h2 className="text-4xl font-black italic uppercase mb-4 tracking-tighter">Waktunya Berkreasi!</h2>
            <p className="text-white/60 font-medium mb-10 text-lg">Yuk, gabung jadi member dan jelajahi ribuan resep lezat!</p>
            <Link to="/login" className="w-full bg-emerald-500 text-black font-black uppercase italic py-6 rounded-2xl flex items-center justify-center gap-3 text-lg hover:bg-emerald-400 transition-all">
              <LogIn size={24} /> MASUK ATAU DAFTAR
            </Link>
          </div>
        ) : (
          // TAMPILAN PROFIL (SUDAH LOGIN)
          <>
            <div className="flex flex-col items-center mb-12">
              <div className="w-28 h-28 bg-emerald-500 rounded-[2.5rem] flex items-center justify-center mb-6 shadow-lg rotate-3 hover:rotate-0 transition-transform duration-500">
                <span className="text-black text-5xl font-black italic">{userProfile.name?.charAt(0).toUpperCase() || "U"}</span>
              </div>
              <h2 className="text-4xl font-black italic uppercase tracking-tighter">{userProfile.name}</h2>
              <p className="text-emerald-500 font-black text-[10px] tracking-[0.4em] mt-2 opacity-50">PREMIUM MEMBER</p>
            </div>

            <div className="space-y-6 mb-12 text-left">
              {/* Username Field */}
              <div className="bg-white/5 border border-white/5 p-6 rounded-2xl flex items-center gap-5">
                <User className="text-emerald-500" size={20} />
                <div className="flex flex-col flex-1">
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Username</span>
                  {isEditing ? (
                    <input type="text" value={tempName} onChange={(e) => setTempName(e.target.value)} className="bg-transparent border-b border-emerald-500 text-lg font-bold text-white outline-none py-1" autoFocus />
                  ) : (
                    <span className="text-lg font-bold text-white/90">{userProfile.name}</span>
                  )}
                </div>
              </div>

              {/* Bio Field */}
              <div className="bg-white/5 border border-white/5 p-6 rounded-2xl flex flex-col gap-3">
                <div className="flex items-center gap-5">
                  <AlignLeft className="text-emerald-500" size={20} />
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Bio</span>
                </div>
                {isEditing ? (
                  <textarea value={tempBio} onChange={(e) => setTempBio(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white text-sm outline-none h-24 resize-none" />
                ) : (
                  <p className="text-white/60 text-sm italic font-medium leading-relaxed">{userProfile.bio}</p>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {isEditing ? (
                <div className="flex gap-3">
                  <button onClick={handleSaveProfile} className="flex-1 bg-emerald-500 text-black font-black italic uppercase py-5 rounded-2xl flex items-center justify-center gap-3">
                    <Check size={18} /> Save Changes
                  </button>
                  <button onClick={() => setIsEditing(false)} className="px-8 bg-white/10 text-white rounded-2xl"><X size={18} /></button>
                </div>
              ) : (
                <button onClick={() => setIsEditing(true)} className="w-full bg-white text-black font-black italic uppercase py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-emerald-500 transition-all shadow-xl">
                  <Edit3 size={18} /> Edit Profile
                </button>
              )}
              
              <button onClick={handleLogout} className="w-full group bg-transparent border border-white/5 hover:bg-red-500/10 hover:border-red-500/50 py-5 rounded-2xl flex items-center justify-center gap-3 transition-all">
                <LogOut size={18} className="text-white/20 group-hover:text-red-500" />
                <span className="text-white/20 group-hover:text-red-500 font-black italic uppercase text-[10px] tracking-widest">Logout Account</span>
              </button>
            </div>
          </>
        )}
      </div>

      <p className="mt-12 text-white/10 font-black text-[10px] tracking-[1em] uppercase z-10">RESEP Y&H ● 2025</p>
    </div>
  );
}