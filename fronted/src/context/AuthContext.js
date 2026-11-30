import React, { createContext, useState, useContext, useEffect } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const fetchUser = async () => {
    try {
      const response = await API.get('/auth/me');
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
    } catch (error) {
      if (token && token.startsWith('mock-')) {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
          setLoading(false);
          return;
        }
      }
      console.error('Failed to fetch user:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      setToken(response.data.token);
      setUser(response.data.user);
      return response.data;
    } catch (err) {
      // Fallback for offline demo credentials
      const cleanEmail = (email || '').trim().toLowerCase();
      if (cleanEmail === 'admin@gharfix.com' && password === 'password123') {
        const mockAdminUser = {
          id: 'admin-1',
          name: 'GharFix Administrator',
          email: 'admin@gharfix.com',
          role: 'admin',
        };
        const mockToken = 'mock-admin-token';
        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockAdminUser));
        setToken(mockToken);
        setUser(mockAdminUser);
        return { success: true, token: mockToken, user: mockAdminUser };
      }
      if (cleanEmail === 'ahmed.customer@gmail.com' && password === 'password123') {
        const mockCustUser = {
          id: 'cust-1',
          name: 'Ahmed Khan',
          email: 'ahmed.customer@gmail.com',
          role: 'customer',
        };
        const mockToken = 'mock-cust-token';
        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockCustUser));
        setToken(mockToken);
        setUser(mockCustUser);
        return { success: true, token: mockToken, user: mockCustUser };
      }
      if (cleanEmail === 'kashif@electrician.com' && password === 'password123') {
        const mockWorkerUser = {
          id: 'worker-1',
          name: 'Kashif Mehmood',
          email: 'kashif@electrician.com',
          role: 'worker',
        };
        const mockToken = 'mock-worker-token';
        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockWorkerUser));
        setToken(mockToken);
        setUser(mockWorkerUser);
        return { success: true, token: mockToken, user: mockWorkerUser };
      }
      throw err;
    }
  };

  const register = async (userData) => {
    const response = await API.post('/auth/register', userData);
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    setToken(response.data.token);
    setUser(response.data.user);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
