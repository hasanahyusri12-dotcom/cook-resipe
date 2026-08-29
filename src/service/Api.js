const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

export const api = {
  // Daftar resep berdasarkan huruf depan (lebih stabil dari random)
  getMealsByLetter: async (letter) => {
    try {
      const res = await fetch(`${API_BASE}/search.php?f=${letter}`);
      const data = await res.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching meals by letter:', error);
      return [];
    }
  },

  // Ambil banyak resep stabil (gabungan beberapa huruf)
  getMealsCatalog: async () => {
    try {
      const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm'];
      const results = await Promise.all(
        letters.map((l) =>
          fetch(`${API_BASE}/search.php?f=${l}`)
            .then((r) => r.json())
            .then((d) => d.meals || [])
            .catch(() => [])
        )
      );
      // Gabung & hapus duplikat
      const map = new Map();
      results.flat().forEach((m) => {
        if (m?.idMeal) map.set(m.idMeal, m);
      });
      return Array.from(map.values());
    } catch (error) {
      console.error('Error fetching catalog:', error);
      return [];
    }
  },

  getRandomMeals: async (count = 12) => {
    try {
      const promises = Array.from({ length: count }, () =>
        fetch(`${API_BASE}/random.php`).then((res) => res.json())
      );
      const results = await Promise.allSettled(promises);
      return results
        .filter((r) => r.status === 'fulfilled' && r.value.meals?.[0])
        .map((r) => r.value.meals[0]);
    } catch (error) {
      console.error('Error fetching random meals:', error);
      return [];
    }
  },

  searchMeals: async (query) => {
    try {
      const res = await fetch(`${API_BASE}/search.php?s=${encodeURIComponent(query)}`);
      const data = await res.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error searching meals:', error);
      return [];
    }
  },

  getMealById: async (id) => {
    try {
      const res = await fetch(`${API_BASE}/lookup.php?i=${id}`);
      const data = await res.json();
      return data.meals?.[0] || null;
    } catch (error) {
      console.error('Error fetching meal by ID:', error);
      return null;
    }
  },

  getMealsByCategory: async (category) => {
    try {
      const res = await fetch(`${API_BASE}/filter.php?c=${encodeURIComponent(category)}`);
      const data = await res.json();
      return data.meals || [];
    } catch (error) {
      console.error('Error fetching meals by category:', error);
      return [];
    }
  },

  getCategories: async () => {
    try {
      const res = await fetch(`${API_BASE}/categories.php`);
      const data = await res.json();
      return data.categories || [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },
};

export const extractIngredients = (meal) => {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient?.trim()) {
      ingredients.push({ ingredient: ingredient.trim(), measure: measure?.trim() || '' });
    }
  }
  return ingredients;
};

export const formatInstructions = (instructions) => {
  if (!instructions) return [];
  return instructions
    .split(/\r?\n|\.\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 5);
};
