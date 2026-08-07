/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user && !!token;

  // On mount, validate existing token
  useEffect(() => {
    const validateToken = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          const res = await authAPI.getMe();
          setUser(res.data.data);
          setToken(storedToken);
        } catch {
          localStorage.removeItem('token');
          setUser(null);
          setToken(null);
        }
      }
      setLoading(false);
    };
    validateToken();
  }, []);

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password });
    const { token: newToken, user: userData } = res.data;
    // handle varying response shapes
    const t = newToken || res.data.token || res.data.data?.token;
    const u = userData || res.data.data?.user || res.data.data;
    localStorage.setItem('token', t);
    setToken(t);
    // Fetch full user profile
    try {
      const meRes = await authAPI.getMe();
      setUser(meRes.data.data);
    } catch {
      setUser(u);
    }
    return res.data;
  };

  const register = async (name, email, password) => {
    const res = await authAPI.register({ name, email, password });
    const { token: newToken, user: userData } = res.data;
    const t = newToken || res.data.token || res.data.data?.token;
    const u = userData || res.data.data?.user || res.data.data;
    localStorage.setItem('token', t);
    setToken(t);
    try {
      const meRes = await authAPI.getMe();
      setUser(meRes.data.data);
    } catch {
      setUser(u);
    }
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, isAuthenticated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
