import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { token, chef, logout } = useAuth();

  const dashboardPath =
    chef?.role === 'admin' ? '/admin' :
    chef?.role === 'customer' ? '/my-account' :
    '/dashboard';

  const dashboardLabel =
    chef?.role === 'admin' ? 'Admin Panel' :
    chef?.role === 'customer' ? 'My Account' :
    'Dashboard';

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🍃 Recipe Nest</Link>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
        <NavLink to="/chefs" className={({ isActive }) => isActive ? 'active' : ''}>Chefs</NavLink>
        <NavLink to="/recipes" className={({ isActive }) => isActive ? 'active' : ''}>Recipes</NavLink>
      </div>
      <div className="navbar-auth">
        {token ? (
          <>
            <span className="navbar-role">{chef?.role}</span>
            <NavLink to={dashboardPath} className="btn btn-outline">{dashboardLabel}</NavLink>
            <button className="btn btn-primary" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="btn btn-outline">Login</NavLink>
            <NavLink to="/register" className="btn btn-primary">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
