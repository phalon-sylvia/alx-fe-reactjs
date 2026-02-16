import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useRecipeStore from '../store/recipeStore';

function EditRecipeForm() {
  const { id } = useParams();
  const recipeId = Number(id);
  const recipe = useRecipeStore(state => state.recipes.find(r => r.id === recipeId));
  const updateRecipe = useRecipeStore(state => state.updateRecipe);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (recipe) {
   
      (recipe.title || '');
    (recipe.description || '');
    }
  }, [recipe, setTitle, setDescription]);

  if (!recipe) return <p>Recipe not found.</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    updateRecipe({ id: recipeId, title: title.trim(), description: description.trim() });
    navigate(`/recipes/${recipeId}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #eee', padding: 12, borderRadius: 6 }}>
      <h3>Edit Recipe</h3>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ display: 'block', width: '100%', padding: 8, marginBottom: 8 }}
        required
      />
      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        style={{ display: 'block', width: '100%', padding: 8, minHeight: 80, marginBottom: 8 }}
      />
      <button type="submit" style={{ backgroundColor: '#0b3d91', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 4 }}>
        Save Changes
      </button>
    </form>
  );
}

export default EditRecipeForm;