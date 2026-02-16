import React from 'react';
import { Link } from 'react-router-dom';
import useRecipeStore from '../store/recipeStore';

function RecipeList() {
  const searchTerm = useRecipeStore(state => state.searchTerm);
  const recipes = useRecipeStore(state => (searchTerm ? state.filteredRecipes : state.recipes));

  if (!recipes || recipes.length === 0) {
    return <p>No recipes found.</p>;
  }

  return (
    <div>
      {recipes.map(recipe => (
        <div key={recipe.id} style={{ border: '1px solid #f0f0f0', padding: 12, marginBottom: 8, borderRadius: 6 }}>
          <h3 style={{ margin: '0 0 6px' }}>{recipe.title}</h3>
          <p style={{ margin: '0 0 8px' }}>{recipe.description}</p>
          <div>
            <Link to={`/recipes/${recipe.id}`} style={{ marginRight: 8 }}>View</Link>
            <Link to={`/edit/${recipe.id}`}>Edit</Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export default RecipeList;