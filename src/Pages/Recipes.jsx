import { useContext, useState, useMemo, useEffect } from 'react';
import { RecipeContext } from '../Context/RecipeContext';
import RecipeCard from '../Components/RecipeCard';
import Pagination from '../Components/Pagination'; 
import { Search, SearchX, SlidersHorizontal, ChevronDown, RefreshCcw } from 'lucide-react';

export default function Recipes() {
  const { recipes } = useContext(RecipeContext);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list')
      .then(res => res.json())
      .then(data => {
        setCategories(data.meals?.slice(0, 6) || []);
      });
  }, []);

  // LOGIKA UTAMA: Search, Filter, dan Sorting
  const filteredAndSorted = useMemo(() => {
    if (!recipes) return [];
    return recipes
      .filter(r => {
        const matchSearch = r.strMeal.toLowerCase().includes(search.toLowerCase());
        const matchCategory = selectedCategory === "All" || r.strCategory === selectedCategory;
        return matchSearch && matchCategory;
      })
      .sort((a, b) => {
        if (sortBy === "A-Z") return a.strMeal.localeCompare(b.strMeal);
        if (sortBy === "Z-A") return b.strMeal.localeCompare(a.strMeal);
        if (sortBy === "Popular") return b.idMeal - a.idMeal;
        return 0;
      });
  }, [recipes, search, sortBy, selectedCategory]);


  if (!recipes) return null;

  const indexOfLastItem = currentPage * itemsPerPage;
  const currentItems = filteredAndSorted.slice(indexOfLastItem - itemsPerPage, indexOfLastItem);
  const totalPages = Math.ceil(filteredAndSorted.length / itemsPerPage);

  return (
    <div className="min-h-screen relative bg-black overflow-hidden font-sans">
      
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover blur-[5px] opacity-60" 
          alt="bg-food" 
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/20 to-black"></div> 
      </div>

      <div className="relative z-10 max-w-7xl mx-auto pt-40 pb-20 px-6 md:px-10">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="text-center md:text-left">
            <h1 className="text-white text-5xl md:text-6xl font-black uppercase tracking-tighter italic leading-none mb-2">
              DISCOVERY
            </h1>
            <p className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.4em]">Premium Recipes Hub</p>
          </div>

          <div className="relative w-full md:w-100">
            <input 
              type="text" 
              value={search}
              placeholder="Find your taste..." 
              className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl py-5 px-8 text-sm font-bold text-white outline-none focus:border-emerald-500/50 transition-all shadow-2xl"
              onChange={(e) => { 
                setSearch(e.target.value); 
                setCurrentPage(1); // RESET HALAMAN DISINI
              }}
            />
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20" size={20} />
          </div>
        </div>

        <div className="relative mb-12">
          <button 
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-4 bg-white/5 border border-white/20 px-8 py-4 rounded-2xl hover:bg-white/10 transition-all backdrop-blur-xl shadow-lg"
          >
            <SlidersHorizontal size={18} className="text-emerald-500" />
            <span className="text-[12px] font-black uppercase tracking-widest text-white">
              {selectedCategory === "All" && sortBy === "All" ? "Filter & Sort" : "Refined Discovery"}
            </span>
            <ChevronDown size={16} className={`transition-transform duration-300 ${showFilter ? 'rotate-180' : ''}`} />
          </button>

          {showFilter && (
            <div className="absolute mt-4 p-8 bg-black/40 backdrop-blur-[30px] border border-white/10 rounded-[2.5rem] shadow-2xl z-50 w-full max-w-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                
                <div>
                  <p className="text-[10px] font-black uppercase text-emerald-500 mb-5 tracking-[0.2em]">Sort Order</p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { l: "Default", v: "All" },
                      { l: "A - Z", v: "A-Z" },
                      { l: "Z - A", v: "Z-A" },
                      { l: "Popular", v: "Popular" }
                    ].map((item) => (
                      <button
                        key={item.v}
                        onClick={() => { 
                          setSortBy(item.v); 
                          setCurrentPage(1); // RESET HALAMAN DISINI
                          setShowFilter(false); 
                        }}
                        className={`py-3 rounded-xl text-[10px] font-black uppercase transition-all ${
                          sortBy === item.v ? "bg-emerald-500 text-black" : "bg-white/5 text-white/40 border border-white/5"
                        }`}
                      >
                        {item.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase text-emerald-500 mb-5 tracking-[0.2em]">Categories</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => { 
                        setSelectedCategory("All"); 
                        setCurrentPage(1); // RESET HALAMAN DISINI
                        setShowFilter(false); 
                      }}
                      className={`py-3 rounded-xl text-[10px] font-black uppercase ${selectedCategory === "All" ? "bg-emerald-500 text-black" : "bg-white/5 text-white/40"}`}
                    >
                      All
                    </button>
                    {categories.map((cat, i) => (
                      <button 
                        key={i}
                        onClick={() => { 
                          setSelectedCategory(cat.strCategory); 
                          setCurrentPage(1); // RESET HALAMAN DISINI
                          setShowFilter(false); 
                        }}
                        className={`py-3 rounded-xl text-[10px] font-black uppercase ${
                          selectedCategory === cat.strCategory ? "bg-emerald-500 text-black" : "bg-white/5 text-white/40"
                        }`}
                      >
                        {cat.strCategory}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>

        {filteredAndSorted.length === 0 ? (
          <div className="mt-20 py-32 flex flex-col items-center justify-center text-center bg-white/5 backdrop-blur-sm rounded-[3rem] border border-dashed border-white/10">
            <SearchX size={80} className="text-white/10 mb-6" />
            <h2 className="text-white/40 text-sm font-black uppercase tracking-[0.4em]">Recipe Not Found</h2>
            <button 
              onClick={() => { setSearch(""); setSelectedCategory("All"); setSortBy("All"); setCurrentPage(1); }}
              className="mt-8 flex items-center gap-2 text-emerald-500 text-[10px] font-black uppercase border border-emerald-500/20 px-6 py-3 rounded-full"
            >
              <RefreshCcw size={14} /> Reset
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {currentItems.map((item) => (
              <RecipeCard key={item.idMeal} recipe={item} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-24">
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        )}
      </div>
    </div>
  );
}