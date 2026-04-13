import { useNavigate } from 'react-router-dom';
import './ChefCard.css';

export default function ChefCard({ chef }) {
  const navigate = useNavigate();
  const chefId = chef.id || chef._id;
  const bio = chef.bio && chef.bio.length > 150 ? chef.bio.slice(0, 150) + '…' : chef.bio;

  return (
    <div className="chef-card" onClick={() => navigate(`/chefs/${chefId}`)}>
      <div className="chef-card-img-wrap">
        <img
          src={chef.photo_url || 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400'}
          alt={chef.name}
          className="chef-card-img"
        />
      </div>
      <div className="chef-card-body">
        <h3>{chef.name}</h3>
        <p>{bio || 'Passionate chef sharing amazing recipes.'}</p>
        <div className="chef-card-footer">
          <span className="chef-card-link">View Profile →</span>
        </div>
      </div>
    </div>
  );
}
