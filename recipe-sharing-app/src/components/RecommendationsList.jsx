import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useRecipeStore from '../store/recipeStore';

function RecommendationsList() {
  const recommendations = useRecipeStore(state => state.recommendations);
  const generateRecommendations = useRecipeStore(state => state.generateRecommendations);

  useEffect(() => {
    generateRecommendations();
  }, []);

  if (!recommendations || recommendations.length === 0) {
    return (
      <div>
        <h3>Recommendations</h3>
        <p>No recommendations yet. Favorite recipes to get suggestions.</p>
      </div>
    );
  }

  return (
    <div>
      <h3>Recommendations</h3>
      {recommendations.map(r => (
        <div key={r.id} style={{ marginBottom: 8 }}>
          <Link to={`/recipes/${r.id}`} style={{ textDecoration: 'none', color: '#0b3d91' }}>{r.title}</Link>
        </div>
      ))}
    </div>
  );
}

export default RecommendationsList;