import { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [chef, setChef] = useState(() => {
    const c = localStorage.getItem('chef');
    return c ? JSON.parse(c) : null;
  });
  const navigate = useNavigate();

  const login = (newToken, newChef) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('chef', JSON.stringify(newChef));
    setToken(newToken);
    setChef(newChef);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('chef');
    setToken(null);
    setChef(null);
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ token, chef, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
