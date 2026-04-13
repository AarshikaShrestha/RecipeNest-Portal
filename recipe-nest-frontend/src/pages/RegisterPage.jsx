import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './RegisterPage.css';

const initialForm = {
  name: '', age: '', gender: '', email: '',
  password: '', confirmPassword: '', bio: '',
};

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('customer');
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });  

  const validate = () => {
    if (!form.name.trim()) return 'Full name is required.';
    if (!form.age || form.age < 13 || form.age > 120) return 'Please enter a valid age (13–120).';
    if (!form.gender) return 'Please select your gender.';
    if (!form.email.trim()) return 'Email is required.';
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Please enter a valid email.';
    if (form.password.length < 6) return 'Password must be at least 6 characters.';
    if (form.password !== form.confirmPassword) return 'Passwords do not match.';
    return null;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    setError('');
    setLoading(true);
    try {
      const payload = {
        name: form.name, age: parseInt(form.age), gender: form.gender,
        email: form.email, password: form.password,
        bio: role === 'chef' ? (form.bio || 'Passionate chef') : 'Food lover',
        role,
      };
      const res = await api.post('/api/auth/register', payload);
      login(res.data.token, res.data.chef);
      navigate(role === 'customer' ? '/my-account' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        {/* Header */}
        <div className="register-header">
          <Link to="/" className="register-logo">🍃 Recipe Nest</Link>
          <h1>Create Account</h1>
          <p>Join our community of food lovers and talented chefs</p>
        </div>

        {/* Role Selector */}
        <div className="role-selector">
          <button
            type="button"
            className={`role-option ${role === 'customer' ? 'active' : ''}`}
            onClick={() => { setRole('customer'); setError(''); }}
          >
            <span className="role-icon">🍽️</span>
            <span className="role-title">Food Lover</span>
            <span className="role-desc">Browse & discover recipes</span>
          </button>
          <button
            type="button"
            className={`role-option ${role === 'chef' ? 'active' : ''}`}
            onClick={() => { setRole('chef'); setError(''); }}
          >
            <span className="role-icon">👨‍🍳</span>
            <span className="role-title">Chef</span>
            <span className="role-desc">Share your recipes</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="register-form" noValidate>
          {error && <div className="form-error">{error}</div>}

          <div className="form-row">
            <div className="form-group">
              <label>Full Name <span>*</span></label>
              <input
                type="text" name="name" value={form.name}
                onChange={handleChange} placeholder="John Smith" required
              />
            </div>
            <div className="form-group">
              <label>Age <span>*</span></label>
              <input
                type="number" name="age" value={form.age}
                onChange={handleChange} placeholder="25" min="13" max="120" required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Gender <span>*</span></label>
            <div className="gender-options">
              {['Male', 'Female', 'Other', 'Prefer not to say'].map(g => (
                <label key={g} className={`gender-btn ${form.gender === g ? 'active' : ''}`}>
                  <input
                    type="radio" name="gender" value={g}
                    checked={form.gender === g} onChange={handleChange}
                  />
                  {g}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Email Address <span>*</span></label>
            <input
              type="email" name="email" value={form.email}
              onChange={handleChange} placeholder="you@example.com" required
            />
          </div>

          {role === 'chef' && (
            <div className="form-group">
              <label>Bio <span className="optional">(optional)</span></label>
              <textarea
                name="bio" value={form.bio} onChange={handleChange}
                placeholder="Tell us about your culinary journey..."
                rows={3}
              />
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label>Password <span>*</span></label>
              <div className="password-wrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password" value={form.password}
                  onChange={handleChange} placeholder="Min. 6 characters" required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Confirm Password <span>*</span></label>
              <div className="password-wrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword" value={form.confirmPassword}
                  onChange={handleChange} placeholder="Repeat password" required
                />
              </div>
            </div>
          </div>

          {/* Password match indicator */}
          {form.confirmPassword && (
            <div className={`password-match ${form.password === form.confirmPassword ? 'ok' : 'fail'}`}>
              {form.password === form.confirmPassword ? '✓ Passwords match' : '✗ Passwords do not match'}
            </div>
          )}

          <label className="show-password-toggle">
            <input
              type="checkbox" checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />
            Show password
          </label>

          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? 'Creating account…' : `Register as ${role === 'chef' ? 'Chef' : 'Food Lover'}`}
          </button>
        </form>

        <p className="login-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
