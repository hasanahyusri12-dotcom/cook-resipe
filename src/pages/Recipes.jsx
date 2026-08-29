import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { Lock, LogIn } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { api } from '../service/Api';
import { useAuth } from '../context/useAuth';

const PAGE_SIZE = 12;

const Recipes = () => {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const selectedCategory = searchParams.get('category') || '';
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);

  // allMeals = daftar lengkap hasil filter saat ini (belum di-slice per halaman)
  const [allMeals, setAllMeals] = useState([]);
  const [pageMeals, setPageMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  // Ambil daftar kategori sekali saja
  useEffect(() => {
    if (!isLoggedIn) return;
    api.getCategories().then(setCategories);
  }, [isLoggedIn]);

  // Ambil daftar resep sesuai search/kategori — TIDAK acak, hasilnya stabil
  // selama filter (search/kategori) sama, jadi refresh gak ganti-ganti isi.
  useEffect(() => {
    if (!isLoggedIn) return undefined;
    let cancelled = false;

    const loadList = async () => {
      setLoading(true);
      try {
        let mealsData = [];
        if (searchQuery) {
          mealsData = await api.searchMeals(searchQuery);
        } else if (selectedCategory) {
          mealsData = await api.getMealsByCategory(selectedCategory);
        } else {
          mealsData = await api.getMealsCatalog();
        }
        if (!cancelled) setAllMeals(mealsData);
      } catch (error) {
        console.error('Error loading data:', error);
        if (!cancelled) setAllMeals([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadList();
    return () => { cancelled = true; };
  }, [searchQuery, selectedCategory, isLoggedIn]);

  const totalPages = Math.max(1, Math.ceil(allMeals.length / PAGE_SIZE));

  // Kalau halaman di URL kelebihan (misal pindah kategori pas lagi di halaman 5),
  // balikin ke halaman 1 — di-adjust langsung saat render, bukan lewat effect.
  const [checkedFor, setCheckedFor] = useState(null);
  const filterKey = `${searchQuery}|${selectedCategory}|${allMeals.length}`;
  if (!loading && checkedFor !== filterKey) {
    setCheckedFor(filterKey);
    if (page > totalPages) {
      const next = new URLSearchParams(searchParams);
      next.set('page', '1');
      setSearchParams(next, { replace: true });
    }
  }

  // Ambil detail lengkap untuk resep di halaman aktif saja (biar hemat request)
  const loadPageDetails = useCallback(async () => {
    const slice = allMeals.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    if (slice.length === 0) {
      setPageMeals([]);
      return;
    }
    // Katalog & pencarian sudah lengkap datanya, kategori belum (perlu getMealById)
    const needsDetail = selectedCategory && !searchQuery;
    if (!needsDetail) {
      setPageMeals(slice);
      return;
    }
    const detailed = await Promise.all(
      slice.map((meal) => api.getMealById(meal.idMeal).catch(() => null))
    );
    setPageMeals(detailed.filter(Boolean));
  }, [allMeals, page, selectedCategory, searchQuery]);

  useEffect(() => {
    loadPageDetails();
  }, [loadPageDetails]);

  const goToPage = (p) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(p));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category) => {
    const next = new URLSearchParams(searchParams);
    if (category) {
      next.set('category', category);
    } else {
      next.delete('category');
    }
    next.delete('page');
    setSearchParams(next);
  };

  const handleReload = () => {
    // Muat ulang daftar dari awal (bukan random) — trigger via key filter yang sama
    const next = new URLSearchParams(searchParams);
    next.delete('page');
    setSearchParams(next);
  };

  // Bikin daftar nomor halaman yang ditampilkan (maks 5 tombol angka)
  const pageNumbers = () => {
    const nums = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, start + 4);
    for (let p = start; p <= end; p++) nums.push(p);
    return nums;
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <Lock className="w-12 h-12 text-stone-300 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-stone-800 mb-2">Khusus Member</h2>
        <p className="text-stone-500 mb-6">Login dulu untuk menjelajahi semua resep.</p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-full transition-colors"
        >
          <LogIn className="w-4 h-4" /> Masuk Sekarang
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {searchQuery 
                ? `Hasil pencarian: "${searchQuery}"` 
                : selectedCategory
                ? `Resep ${selectedCategory}`
                : 'Resep Masakan'
              }
            </h1>
            <p className="text-gray-600">
              {allMeals.length} resep ditemukan
              {totalPages > 1 && ` · Halaman ${page} dari ${totalPages}`}
            </p>
          </div>

          <button
            onClick={handleReload}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-teal-400 text-white rounded-lg hover:shadow-lg transition-all"
          >
            🔄 Muat Ulang
          </button>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <label htmlFor="category-select" className="block font-semibold text-gray-700 mb-2">
            Kategori
          </label>
          <div className="relative max-w-xs">
            <select
              id="category-select"
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full appearance-none px-4 py-2.5 pr-10 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-red-400/50 focus:border-red-400 cursor-pointer"
            >
              <option value="">Semua Kategori</option>
              {categories.map((category) => (
                <option key={category.strCategory} value={category.strCategory}>
                  {category.strCategory}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              ▾
            </span>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600">Memuat resep...</p>
        </div>
      ) : pageMeals.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🍽️</div>
          <h3 className="text-2xl font-semibold text-gray-700 mb-2">
            Tidak ada resep ditemukan
          </h3>
          <p className="text-gray-600 mb-6">
            {searchQuery ? `Coba kata kunci lain` : `Coba pilih kategori lain`}
          </p>
          <button
            onClick={handleReload}
            className="bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold px-6 py-3 rounded-full"
          >
            Muat Ulang
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {pageMeals.map(meal => (
              <RecipeCard key={meal.idMeal} meal={meal} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                onClick={() => goToPage(page - 1)}
                disabled={page <= 1}
                className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ← Sebelumnya
              </button>

              {pageNumbers()[0] > 1 && (
                <>
                  <button
                    onClick={() => goToPage(1)}
                    className="w-9 h-9 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    1
                  </button>
                  <span className="text-gray-400 px-1">…</span>
                </>
              )}

              {pageNumbers().map((p) => (
                <button
                  key={p}
                  onClick={() => goToPage(p)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                    p === page
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {p}
                </button>
              ))}

              {pageNumbers()[pageNumbers().length - 1] < totalPages && (
                <>
                  <span className="text-gray-400 px-1">…</span>
                  <button
                    onClick={() => goToPage(totalPages)}
                    className="w-9 h-9 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                onClick={() => goToPage(page + 1)}
                disabled={page >= totalPages}
                className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Selanjutnya →
              </button>
            </div>
          )}
        </>
      )}

      {/* API Info */}
      <div className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
        <p>🍳 Resep Masak Simple Dan Lezat</p>
      </div>
    </div>
  );
};

export default Recipes;
