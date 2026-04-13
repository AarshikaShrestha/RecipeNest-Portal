import { useEffect, useRef, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './DashboardPage.css';

const emptyRecipe = { title: '', description: '', image_url: '', ingredients: '', instructions: '' };

export default function DashboardPage() {
  const { chef: authChef } = useAuth();
  const [profile, setProfile] = useState({ name: '', bio: '', photo_url: '' });
  const [photoPreview, setPhotoPreview] = useState('');
  const [profileMsg, setProfileMsg] = useState('');
  const [profileError, setProfileError] = useState('');
  const [showEditProfile, setShowEditProfile] = useState(false);
  const fileInputRef = useRef();

  const [recipes, setRecipes] = useState([]);
  const [recipeForm, setRecipeForm] = useState(emptyRecipe);
  const [editingId, setEditingId] = useState(null);
  const [recipeMsg, setRecipeMsg] = useState('');
  const [recipeError, setRecipeError] = useState('');
  const [showRecipeForm, setShowRecipeForm] = useState(false);

  useEffect(() => {
    if (!authChef) return;
    api.get(`/api/chefs/${authChef.id}`).then(res => {
      const c = res.data;
      setProfile({ name: c.name || '', bio: c.bio || '', photo_url: c.photo_url || '' });
      setPhotoPreview(c.photo_url || '');
    });
    api.get(`/api/chefs/${authChef.id}/recipes`).then(res => setRecipes(res.data));
  }, [authChef]);

  // Compress image to max 800px and convert to JPEG base64
  const handlePhotoChange = e => {
    const file = e.target.files[0];
    if (!file) return;

    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      const MAX = 800;
      let { width, height } = img;
      if (width > MAX || height > MAX) {
        if (width > height) { height = Math.round(height * MAX / width); width = MAX; }
        else { width = Math.round(width * MAX / height); height = MAX; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width; canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);
      const compressed = canvas.toDataURL('image/jpeg', 0.75);
      URL.revokeObjectURL(objectUrl);
      setPhotoPreview(compressed);
      setProfile(p => ({ ...p, photo_url: compressed }));
    };
    img.src = objectUrl;
  };

  const handleProfileSubmit = async e => {
    e.preventDefault();
    setProfileMsg(''); setProfileError('');
    try {
      await api.put(`/api/chefs/${authChef.id}`, profile);
      setProfileMsg('Profile updated successfully!');
      setShowEditProfile(false);
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Update failed.');
    }
  };

  const handleRecipeChange = e => setRecipeForm({ ...recipeForm, [e.target.name]: e.target.value });

  const handleRecipeSubmit = async e => {
    e.preventDefault();
    setRecipeMsg(''); setRecipeError('');
    try {
      if (editingId) {
        const res = await api.put(`/api/recipes/${editingId}`, recipeForm);
        setRecipes(recipes.map(r => r.id === editingId ? res.data : r));
        setRecipeMsg('Recipe updated!');
      } else {
        const res = await api.post('/api/recipes', recipeForm);
        setRecipes([res.data, ...recipes]);
        setRecipeMsg('Recipe added!');
      }
      setRecipeForm(emptyRecipe);
      setEditingId(null);
      setShowRecipeForm(false);
    } catch (err) {
      setRecipeError(err.response?.data?.message || 'Operation failed.');
    }
  };

  const startEdit = recipe => {
    setRecipeForm({
      title: recipe.title,
      description: recipe.description || '',
      image_url: recipe.image_url || '',
      ingredients: recipe.ingredients || '',
      instructions: recipe.instructions || '',
    });
    setEditingId(recipe.id);
    setShowRecipeForm(true);
    setRecipeMsg(''); setRecipeError('');
  };

  const handleDelete = async id => {
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;
    try {
      await api.delete(`/api/recipes/${id}`);
      setRecipes(recipes.filter(r => r.id !== id));
      setRecipeMsg('Recipe deleted.');
    } catch (err) {
      setRecipeError(err.response?.data?.message || 'Delete failed.');
    }
  };

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>

      {/* Profile Card */}
      <section className="dashboard-section profile-section">
        <div className="profile-card">
          <img
            src={photoPreview || 'https://placehold.co/100x100?text=Chef'}
            alt={profile.name}
            className="profile-avatar"
          />
          <div className="profile-info">
            <h2>{profile.name || 'Your Name'}</h2>
            <p>{profile.bio || 'No bio yet.'}</p>
          </div>
          <button
            className="btn-edit-profile"
            onClick={() => { setShowEditProfile(!showEditProfile); setProfileMsg(''); setProfileError(''); }}
          >
            {showEditProfile ? '✕ Cancel' : '✏️ Edit Profile'}
          </button>
        </div>

        {/* Collapsible Edit Form */}
        {showEditProfile && (
          <div className="edit-profile-form-wrap">
            <h3>Edit Profile</h3>
            {profileMsg && <p className="success-msg">{profileMsg}</p>}
            {profileError && <p className="error-msg">{profileError}</p>}
            <form onSubmit={handleProfileSubmit} className="dashboard-form">

              {/* Photo upload */}
              <label>Profile Photo</label>
              <div className="photo-upload-row">
                <img
                  src={photoPreview || 'https://placehold.co/72x72?text=Chef'}
                  alt="preview"
                  className="photo-preview"
                />
                <div className="photo-upload-actions">
                  <button type="button" className="btn-upload" onClick={() => fileInputRef.current.click()}>
                    📷 Choose Photo
                  </button>
                  {photoPreview && (
                    <button type="button" className="btn-remove-photo" onClick={() => { setPhotoPreview(''); setProfile(p => ({ ...p, photo_url: '' })); }}>
                      Remove
                    </button>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handlePhotoChange}
                  />
                  <span className="photo-hint">JPG, PNG or GIF — max 2MB</span>
                </div>
              </div>

              <label>Name</label>
              <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} required />

              <label>Bio</label>
              <textarea value={profile.bio} onChange={e => setProfile({ ...profile, bio: e.target.value })} rows={3} />

              <div className="form-actions">
                <button type="submit">Save Profile</button>
                <button type="button" className="btn-cancel" onClick={() => setShowEditProfile(false)}>Cancel</button>
              </div>
            </form>
          </div>
        )}
      </section>

      {/* Recipe Management */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2>My Recipes <span className="recipe-count">{recipes.length}</span></h2>
          <button className="btn-add" onClick={() => { setShowRecipeForm(!showRecipeForm); setEditingId(null); setRecipeForm(emptyRecipe); }}>
            {showRecipeForm && !editingId ? '✕ Cancel' : '+ Add Recipe'}
          </button>
        </div>

        {recipeMsg && <p className="success-msg">{recipeMsg}</p>}
        {recipeError && <p className="error-msg">{recipeError}</p>}

        {showRecipeForm && (
          <form onSubmit={handleRecipeSubmit} className="dashboard-form recipe-form">
            <h3>{editingId ? 'Edit Recipe' : 'New Recipe'}</h3>
            <label>Title</label>
            <input name="title" value={recipeForm.title} onChange={handleRecipeChange} required />
            <label>Description</label>
            <textarea name="description" value={recipeForm.description} onChange={handleRecipeChange} rows={2} />
            <label>Image URL</label>
            <input name="image_url" value={recipeForm.image_url} onChange={handleRecipeChange} placeholder="https://..." />
            <label>Ingredients</label>
            <textarea name="ingredients" value={recipeForm.ingredients} onChange={handleRecipeChange} rows={4} required placeholder="One ingredient per line..." />
            <label>Instructions</label>
            <textarea name="instructions" value={recipeForm.instructions} onChange={handleRecipeChange} rows={5} required placeholder="Step by step instructions..." />
            <div className="form-actions">
              <button type="submit">{editingId ? 'Update Recipe' : 'Add Recipe'}</button>
              <button type="button" className="btn-cancel" onClick={() => { setShowRecipeForm(false); setEditingId(null); setRecipeForm(emptyRecipe); }}>Cancel</button>
            </div>
          </form>
        )}

        <div className="recipe-list">
          {recipes.length === 0 && <p className="empty-msg">No recipes yet. Add your first one!</p>}
          {recipes.map((r) => {
            const recipeId = r.id || r._id;
            return (
              <div key={recipeId} className="recipe-list-item">
                <img
                  src={r.image_url || 'https://placehold.co/60x60?text=Food'}
                  alt={r.title}
                  className="recipe-list-thumb"
                />
                <div className="recipe-list-info">
                  <strong>{r.title}</strong>
                  <span>{r.description?.slice(0, 90) || 'No description.'}</span>
                </div>
                <div className="recipe-list-actions">
                  <button className="btn-edit" onClick={() => startEdit({ ...r, id: recipeId })}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(recipeId)}>Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
