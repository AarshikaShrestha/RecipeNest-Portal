import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import RecipeCard from '../components/RecipeCard';
import { useAuth } from '../context/AuthContext';
import './HomePage.css';

export default function HomePage() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { token } = useAuth();

  useEffect(() => {
    api.get('/api/recipes?limit=6')
      .then(res => setRecipes(res.data))
      .catch(() => setError('Could not load recipes. Please try again later.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-badge">✦ Chef Portal</div>
          <h1>Where Great Recipes Find Their Home</h1>
          <p>Discover authentic recipes from talented chefs around the world. Cook, share, and connect.</p>
          <div className="hero-actions">
            <Link to="/recipes" className="hero-cta">Explore Recipes</Link>
            <Link to="/chefs" className="hero-cta-outline">Meet the Chefs</Link>
            {!token && (
              <Link to="/register" className="hero-cta-register">Join Free →</Link>
            )}
          </div>
        </div>
      </section>

      <div className="stats-bar">
        <div className="stat-item"><strong>50+</strong><span>Recipes</span></div>
        <div className="stat-item"><strong>12</strong><span>Chefs</span></div>
        <div className="stat-item"><strong>6</strong><span>Cuisines</span></div>
        <div className="stat-item"><strong>100%</strong><span>Delicious</span></div>
      </div>

      <section className="featured-section">
        <div className="section-header">
          <h2>Trending Recipes</h2>
          <Link to="/recipes">View all →</Link>
        </div>
        {loading && <p className="status-msg">Loading recipes…</p>}
        {error && <p className="status-msg error">{error}</p>}
        <div className="recipe-grid">
          {recipes.map(r => <RecipeCard key={r.id || r._id} recipe={r} hideShare />)}
        </div>
      </section>

      {!token && (
        <section className="cta-section">
          <div className="cta-content">
            <h2>Ready to get started?</h2>
            <p>Join thousands of food lovers and talented chefs on Recipe Nest.</p>
            <div className="cta-buttons">
              <Link to="/register" className="cta-btn-primary">Create Free Account</Link>
              <Link to="/login" className="cta-btn-outline">Sign In</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
