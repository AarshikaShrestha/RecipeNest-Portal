import { useEffect, useState } from 'react';
import api from '../api/axios';
import ChefCard from '../components/ChefCard';
import './ChefsPage.css';

export default function ChefsPage() {
  const [chefs, setChefs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/chefs')
      .then(res => setChefs(res.data))
      .catch(() => setError('Could not load chefs. Please try again later.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="chefs-page">
      <div className="page-hero">
        <h1>Meet Our Chefs</h1>
        <p>Talented culinary artists sharing their passion for food with the world.</p>
      </div>
      {loading && <p className="status-msg">Loading chefs…</p>}
      {error && <p className="status-msg error">{error}</p>}
      <div className="chefs-grid">
        {chefs.map(c => <ChefCard key={c.id} chef={c} />)}
      </div>
    </div>
  );
}
