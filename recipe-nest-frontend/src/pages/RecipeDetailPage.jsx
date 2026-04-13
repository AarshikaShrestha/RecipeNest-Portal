import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import './RecipeDetailPage.css';

export default function RecipeDetailPage() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    api.get(`/api/recipes/${id}`)
      .then(res => setRecipe(res.data))
      .catch(err => { if (err.response?.status === 404) setNotFound(true); })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="status-msg">Loading…</p>;
  if (notFound) return (
    <div className="not-found">
      <h2>Recipe not found</h2>
      <Link to="/recipes">← Back to Recipes</Link>
    </div>
  );

  return (
    <div className="recipe-detail-page">
      <img
        src={recipe.image_url || 'https://placehold.co/900x400?text=Recipe'}
        alt={recipe.title}
        className="recipe-detail-img"
      />
      <div className="recipe-detail-content">
        <h1>{recipe.title}</h1>
        {recipe.description && <p className="recipe-description">{recipe.description}</p>}

        <div className="recipe-sections">
          <div className="recipe-section">
            <h2>Ingredients</h2>
            <pre>{recipe.ingredients}</pre>
          </div>
          <div className="recipe-section">
            <h2>Instructions</h2>
            <pre>{recipe.instructions}</pre>
          </div>
        </div>

        <Link to="/recipes" className="back-link">← Back to Recipes</Link>
      </div>
    </div>
  );
}
