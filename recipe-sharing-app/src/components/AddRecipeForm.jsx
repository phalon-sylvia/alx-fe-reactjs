import React, { useState } from 'react';
import useRecipeStore from '../store/recipeStore';

function AddRecipeForm() {
  const addRecipe = useRecipeStore(state => state.addRecipe);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addRecipe({ id: Date.now(), title: title.trim(), description: description.trim() });
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 16, border: '1px solid #eee', padding: 12, borderRadius: 6 }}>
      <h3 style={{ marginTop: 0 }}>Add a Recipe</h3>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ display: 'block', width: '100%', padding: 8, marginBottom: 8 }}
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        style={{ display: 'block', width: '100%', padding: 8, marginBottom: 8, minHeight: 80 }}
      />
      <button type="submit" style={{ backgroundColor: '#0b3d91', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 4 }}>
        Add Recipe
      </button>
    </form>
  );
}

export default AddRecipeForm;