import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Heart,
  MessageCircle,
  User,
  LogIn,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';

const Navbar = () => {
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Tutup dropdown kalau klik di luar
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setOpen(false);
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive(path)
        ? 'text-orange-600 bg-orange-50'
        : 'text-stone-600 hover:text-orange-600 hover:bg-stone-50'
    }`;

  return (
    <nav className="bg-white border-b border-stone-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold text-orange-500 tracking-tight hover:text-orange-600 transition-colors"
        >
          CookRecipe
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-1">
          <Link to="/" className={linkClass('/')}>
            <Home size={17} />
            <span>Home</span>
          </Link>

          <Link to="/recipes" className={linkClass('/recipes')}>
            <BookOpen size={17} />
            <span>Recipes</span>
          </Link>

          {isLoggedIn ? (
            <div className="relative ml-1" ref={dropdownRef}>
              <button
                onClick={() => setOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  open || ['/profile', '/favorites', '/my-comments'].includes(location.pathname)
                    ? 'text-orange-600 bg-orange-50'
                    : 'text-stone-600 hover:text-orange-600 hover:bg-stone-50'
                }`}
              >
                <User size={17} />
                <span className="max-w-[100px] truncate">{user?.name || 'Profile'}</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Dropdown */}
              {open && (
                <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-xl border border-stone-100 shadow-lg py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <Link
                    to="/favorites"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-orange-600 transition-colors"
                  >
                    <Heart size={16} />
                    Favorites
                  </Link>

                  <Link
                    to="/my-comments"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-orange-600 transition-colors"
                  >
                    <MessageCircle size={16} />
                    My Comments
                  </Link>

                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-orange-600 transition-colors"
                  >
                    <User size={16} />
                    Profile
                  </Link>

                  <div className="my-1.5 border-t border-stone-100" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1.5 ml-1 px-3.5 py-1.5 rounded-lg text-sm font-medium bg-orange-500 text-white hover:bg-orange-600 transition-colors"
            >
              <LogIn size={17} />
              <span>Login</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;