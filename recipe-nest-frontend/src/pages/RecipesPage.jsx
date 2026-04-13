import { useEffect, useState } from 'react';
import api from '../api/axios';
import RecipeCard from '../components/RecipeCard';
import './RecipesPage.css';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState([]);
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/recipes')
      .then(res => setRecipes(res.data))
      .catch(() => setError('Could not load recipes. Please try again later.'))
      .finally(() => setLoading(false));
  }, []);

  const sorted = [...recipes].sort((a, b) => {
    if (sort === 'newest') return new Date(b.created_at) - new Date(a.created_at);
    if (sort === 'oldest') return new Date(a.created_at) - new Date(b.created_at);
    return a.title.localeCompare(b.title);
  });

  return (
    <div className="recipes-page">
      <div className="page-header">
        <h1>See Our Recipes</h1>
        <p>Browse and discover dishes from our talented chefs.</p>
      </div>

      <div className="sort-bar">
        <label>Sort by:</label>
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="alpha">A–Z</option>
        </select>
      </div>

      {loading && <p className="status-msg">Loading recipes…</p>}
      {error && <p className="status-msg error">{error}</p>}

      <div className="recipe-grid">
        {sorted.map(r => <RecipeCard key={r.id || r._id} recipe={r} hideShare />)}
      </div>
    </div>
  );
}
