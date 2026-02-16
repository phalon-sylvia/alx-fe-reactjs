import React from 'react';
import { Link } from 'react-router-dom';
import useRecipeStore from '../store/recipeStore';

function FavoritesList() {
  const favorites = useRecipeStore(state => state.favorites);
  const recipes = useRecipeStore(state => state.recipes);

  const favoriteRecipes = favorites.map(id => recipes.find(r => r.id === id)).filter(Boolean);

  if (favoriteRecipes.length === 0) {
    return (
      <div>
        <h3>My Favorites</h3>
        <p>No favorites yet.</p>
      </div>
    );
  }

  return (
    <div>
      <h3>My Favorites</h3>
      {favoriteRecipes.map(r => (
        <div key={r.id} style={{ marginBottom: 8 }}>
          <Link to={`/recipes/${r.id}`} style={{ textDecoration: 'none', color: '#0b3d91' }}>{r.title}</Link>
        </div>
      ))}
    </div>
  );
}

export default FavoritesList;