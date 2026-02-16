import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import useRecipeStore from '../store/recipeStore';

function RecipeDetails() {
  const { id } = useParams();
  const recipeId = Number(id);
  const recipe = useRecipeStore(state => state.recipes.find(r => r.id === recipeId));
  const deleteRecipe = useRecipeStore(state => state.deleteRecipe);
  const favorites = useRecipeStore(state => state.favorites);
  const addFavorite = useRecipeStore(state => state.addFavorite);
  const removeFavorite = useRecipeStore(state => state.removeFavorite);
  const navigate = useNavigate();

  if (!recipe) {
    return <p>Recipe not found.</p>;
  }

  const isFav = favorites.includes(recipeId);

  const handleDelete = () => {
    deleteRecipe(recipeId);
    navigate('/');
  };

  const toggleFav = () => {
    if (isFav) removeFavorite(recipeId);
    else addFavorite(recipeId);
  };

  return (
    <div style={{ border: '1px solid #eee', padding: 12, borderRadius: 6 }}>
      <h2>{recipe.title}</h2>
      <p>{recipe.description}</p>

      <div style={{ marginTop: 12 }}>
        <button onClick={toggleFav} style={{ marginRight: 8 }}>
          {isFav ? 'Remove Favorite' : 'Add to Favorites'}
        </button>
        <Link to={`/edit/${recipeId}`} style={{ marginRight: 8 }}>Edit</Link>
        <button onClick={handleDelete} style={{ backgroundColor: '#e53e3e', color: 'white', border: 'none', padding: '6px 10px', borderRadius: 4 }}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default RecipeDetails;