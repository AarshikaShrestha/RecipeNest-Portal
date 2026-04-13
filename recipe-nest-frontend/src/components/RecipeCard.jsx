import { useNavigate } from 'react-router-dom';
import './RecipeCard.css';

export default function RecipeCard({ recipe, hideShare = false }) {
  const navigate = useNavigate();
  const recipeId = recipe.id || recipe._id;
  const shareUrl = `${window.location.origin}/recipes/${recipeId}`;

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(recipe.title)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(recipe.title + ' ' + shareUrl)}`,
  };

  return (
    <div className="recipe-card">
      <div className="recipe-card-img-wrap">
        <img
          src={recipe.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600'}
          alt={recipe.title}
          className="recipe-card-img"
        />
      </div>
      <div className="recipe-card-body">
        <h3>{recipe.title}</h3>
        <p>{recipe.description || 'A delicious recipe waiting to be explored.'}</p>
        <div className="recipe-card-actions">
          <button className="btn-read-more" onClick={() => navigate(`/recipes/${recipeId}`)}>
            Read More
          </button>
          {!hideShare && (
            <div className="share-buttons">
              <a href={shareLinks.facebook} target="_blank" rel="noreferrer" className="share-btn" title="Share on Facebook">📘</a>
              <a href={shareLinks.twitter} target="_blank" rel="noreferrer" className="share-btn" title="Share on X">🐦</a>
              <a href={shareLinks.whatsapp} target="_blank" rel="noreferrer" className="share-btn" title="Share on WhatsApp">💬</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
