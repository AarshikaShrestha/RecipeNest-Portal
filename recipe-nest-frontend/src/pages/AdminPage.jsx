import { useEffect, useState } from 'react';
import api from '../api/axios';
import './AdminPage.css';

export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [tab, setTab] = useState('overview');
  const [msg, setMsg] = useState('');

  const loadData = () => {
    api.get('/api/admin/stats').then(r => setStats(r.data));
    api.get('/api/admin/users').then(r => setUsers(r.data));
    api.get('/api/admin/recipes').then(r => setRecipes(r.data));
  };

  useEffect(() => { loadData(); }, []);

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user and all their recipes?')) return;
    await api.delete(`/api/admin/users/${id}`);
    setMsg('User deleted.');
    loadData();
  };

  const changeRole = async (id, role) => {
    await api.put(`/api/admin/users/${id}/role`, { role });
    setMsg(`Role updated to ${role}.`);
    loadData();
  };

  const deleteRecipe = async (id) => {
    if (!window.confirm('Delete this recipe?')) return;
    await api.delete(`/api/admin/recipes/${id}`);
    setMsg('Recipe deleted.');
    loadData();
  };

  return (
    <div className="admin-page">
      <h1>⚙️ Admin Panel</h1>
      {msg && <p className="admin-msg">{msg}</p>}

      <div className="admin-tabs">
        {['overview', 'users', 'recipes'].map(t => (
          <button key={t} className={tab === t ? 'tab active' : 'tab'} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'overview' && stats && (
        <div className="stats-grid">
          <div className="stat-card"><span>{stats.total_users}</span><label>Total Users</label></div>
          <div className="stat-card"><span>{stats.total_chefs}</span><label>Chefs</label></div>
          <div className="stat-card"><span>{stats.total_customers}</span><label>Food Lovers</label></div>
          <div className="stat-card"><span>{stats.total_recipes}</span><label>Recipes</label></div>
        </div>
      )}

      {tab === 'users' && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.map(u => {
                const userId = u.id || u._id;
                return (
                  <tr key={userId}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <select value={u.role} onChange={e => changeRole(userId, e.target.value)} className="role-select">
                      <option value="admin">admin</option>
                      <option value="chef">chef</option>
                      <option value="customer">customer</option>
                    </select>
                  </td>
                  <td>{new Date(u.created_at).toLocaleDateString()}</td>
                  <td>
                    <button className="btn-del" onClick={() => deleteUser(userId)}>Delete</button>
                  </td>
                </tr>
              );
            })}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'recipes' && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>Title</th><th>Chef</th><th>Created</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {recipes.map(r => {
                const recipeId = r.id || r._id;
                return (
                  <tr key={recipeId}>
                    <td>{r.title}</td>
                    <td>{r.chef_name}</td>
                    <td>{new Date(r.created_at).toLocaleDateString()}</td>
                    <td>
                      <button className="btn-del" onClick={() => deleteRecipe(recipeId)}>Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
