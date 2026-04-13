import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import RecipeCard from '../components/RecipeCard';
import './ChefProfilePage.css';

export default function ChefProfilePage() {
  const { id } = useParams();
  const [chef, setChef] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    Promise.all([
      api.get(`/api/chefs/${id}`),
      api.get(`/api/chefs/${id}/recipes`),
    ])
      .then(([chefRes, recipesRes]) => {
        setChef(chefRes.data);
        setRecipes(recipesRes.data);
      })
      .catch(err => {
        if (err.response?.status === 404) setNotFound(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="status-msg">Loading…</p>;
  if (notFound) return (
    <div className="not-found">
      <h2>Chef not found</h2>
      <Link to="/chefs">← Back to Chefs</Link>
    </div>
  );

  const social = chef.social_links || {};

  return (
    <div className="chef-profile-page">
      <div className="chef-profile-header">
        <img
          src={chef.photo_url || 'https://placehold.co/200x200?text=Chef'}
          alt={chef.name}
          className="chef-profile-img"
        />
        <div className="chef-profile-info">
          <h1>{chef.name}</h1>
          <p>{chef.bio}</p>
          <div className="social-links">
            {social.instagram && <a href={social.instagram} target="_blank" rel="noreferrer">Instagram</a>}
            {social.twitter && <a href={social.twitter} target="_blank" rel="noreferrer">Twitter</a>}
            {social.website && <a href={social.website} target="_blank" rel="noreferrer">Website</a>}
          </div>
        </div>
      </div>

      <div className="chef-recipes-section">
        <h2>Recipes by {chef.name}</h2>
        {recipes.length === 0
          ? <p className="status-msg">No recipes yet.</p>
          : <div className="recipe-grid">
              {recipes.map(r => <RecipeCard key={r.id || r._id} recipe={r} hideShare />)}
            </div>
        }
      </div>
    </div>
  );
}
