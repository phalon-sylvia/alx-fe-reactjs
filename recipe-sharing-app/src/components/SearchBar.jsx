import React from 'react';
import useRecipeStore from '../store/recipeStore';

function SearchBar() {
  const setSearchTerm = useRecipeStore(state => state.setSearchTerm);

  return (
    <div style={{ margin: '8px 0 16px' }}>
      <input
        type="text"
        placeholder="Search recipes..."
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ddd' }}
      />
    </div>
  );
}

export default SearchBar;