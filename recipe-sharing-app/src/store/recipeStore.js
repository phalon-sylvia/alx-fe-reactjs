import create from 'zustand';

const useRecipeStore = create((set) => ({
  recipes: [],
  filteredRecipes: [],
  searchTerm: '',
  favorites: [],
  recommendations: [],

  setRecipes: (recipes) => set(() => ({ recipes, filteredRecipes: recipes })),
  addRecipe: (recipe) =>
    set((state) => {
      const recipes = [...state.recipes, recipe];
      const term = state.searchTerm.toLowerCase();
      return {
        recipes,
        filteredRecipes: term ? recipes.filter(r => r.title.toLowerCase().includes(term)) : recipes
      };
    }),
  updateRecipe: (updated) =>
    set((state) => {
      const recipes = state.recipes.map(r => (r.id === updated.id ? updated : r));
      const term = state.searchTerm.toLowerCase();
      return {
        recipes,
        filteredRecipes: term ? recipes.filter(r => r.title.toLowerCase().includes(term)) : recipes
      };
    }),
  deleteRecipe: (id) =>
    set((state) => {
      const recipes = state.recipes.filter(r => r.id !== id);
      const term = state.searchTerm.toLowerCase();
      return {
        recipes,
        filteredRecipes: term ? recipes.filter(r => r.title.toLowerCase().includes(term)) : recipes,
        favorites: state.favorites.filter(fid => fid !== id) 
      };
    }),
  setSearchTerm: (term) =>
    set((state) => {
      const lower = term.toLowerCase();
      return {
        searchTerm: term,
        filteredRecipes: term ? state.recipes.filter(r => r.title.toLowerCase().includes(lower)) : state.recipes
      };
    }),
  addFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.includes(id) ? state.favorites : [...state.favorites, id]
    })),

  removeFavorite: (id) =>
    set((state) => ({ favorites: state.favorites.filter(fid => fid !== id) })),
  generateRecommendations: () =>
    set((state) => {
      const recommended = state.recipes.filter(r => state.favorites.includes(r.id) && Math.random() > 0.5);
      return { recommendations: recommended };
    })
}));

export default useRecipeStore;