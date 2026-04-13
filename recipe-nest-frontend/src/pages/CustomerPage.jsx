import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import RecipeCard from '../components/RecipeCard';
import './CustomerPage.css';

export default function CustomerPage() {
  const { chef: authUser } = useAuth();
  const [profile, setProfile] = useState({ name: '', bio: '', photo_url: '' });
  const [recipes, setRecipes] = useState([]);
  const [chefs, setChefs] = useState([]);
  const [profileMsg, setProfileMsg] = useState('');
  const [profileError, setProfileError] = useState('');
  const [tab, setTab] = useState('discover');

  useEffect(() => {
    if (!authUser) return;
    api.get(`/api/chefs/${authUser.id}`).then(r => {
      setProfile({ name: r.data.name || '', bio: r.data.bio || '', photo_url: r.data.photo_url || '' });
    });
    api.get('/api/recipes').then(r => setRecipes(r.data));
    api.get('/api/chefs').then(r => setChefs(r.data));
  }, [authUser]);

  const handleProfileSave = async e => {
    e.preventDefault();
    setProfileMsg(''); setProfileError('');
    try {
      await api.put(`/api/chefs/${authUser.id}`, { ...profile, bio: profile.bio || 'Food lover' });
      setProfileMsg('Profile updated!');
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Update failed.');
    }
  };

  return (
    <div className="customer-page">
      <h1>🍽️ My Account</h1>

      <div className="customer-tabs">
        {['discover', 'chefs', 'profile'].map(t => (
          <button key={t} className={tab === t ? 'tab active' : 'tab'} onClick={() => setTab(t)}>
            {t === 'discover' ? '🔍 Discover Recipes' : t === 'chefs' ? '👨‍🍳 Browse Chefs' : '👤 My Profile'}
          </button>
        ))}
      </div>

      {tab === 'discover' && (
        <div>
          <h2>Latest Recipes</h2>
          <div className="recipe-grid">
            {recipes.map(r => <RecipeCard key={r.id || r._id} recipe={r} hideShare />)}
          </div>
        </div>
      )}

      {tab === 'chefs' && (
        <div>
          <h2>Our Chefs</h2>
          <div className="chefs-list">
            {chefs.map(c => {
              const chefId = c.id || c._id;
              return (
                <Link to={`/chefs/${chefId}`} key={chefId} className="chef-row">
                  <img src={c.photo_url || 'https://placehold.co/60x60?text=C'} alt={c.name} />
                  <div>
                    <strong>{c.name}</strong>
                    <span>{c.bio?.slice(0, 100) || ''}…</span>
                  </div>
                  <span className="view-link">View →</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'profile' && (
        <div className="profile-section">
          <h2>Edit My Profile</h2>
          {profileMsg && <p className="success-msg">{profileMsg}</p>}
          {profileError && <p className="error-msg">{profileError}</p>}
          <form onSubmit={handleProfileSave} className="profile-form">
            <label>Name</label>
            <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} required />
            <label>Bio</label>
            <textarea value={profile.bio} onChange={e => setProfile({ ...profile, bio: e.target.value })} rows={3} />
            <label>Photo URL</label>
            <input value={profile.photo_url} onChange={e => setProfile({ ...profile, photo_url: e.target.value })} />
            <button type="submit">Save Changes</button>
          </form>
        </div>
      )}
    </div>
  );
}
