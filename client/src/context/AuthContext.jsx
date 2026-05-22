/**
 * Auth Context
 * 
 * Provides global authentication state across the app using React Context API.
 * Manages: user object, JWT token, login, register, logout, and loading states.
 */

import { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/axios';

const AuthContext = createContext(null);

/**
 * Custom hook to access auth context.
 * Usage: const { user, login, logout } = useAuth();
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

/**
 * AuthProvider wraps the app and provides auth state + actions.
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('surpluslink_token'));
  const [loading, setLoading] = useState(true);

  /**
   * On mount, if a token exists in localStorage, validate it
   * by fetching the current user from the server.
   */
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const { data } = await API.get('/auth/me');
          setUser(data);
        } catch (error) {
          // Token is invalid or expired — clear stored data
          console.error('Failed to load user:', error);
          localStorage.removeItem('surpluslink_token');
          localStorage.removeItem('surpluslink_user');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, [token]);

  /**
   * Login action: sends credentials to server, stores token + user.
   */
  const login = async (email, password) => {
    const { data } = await API.post('/auth/login', { email, password });
    localStorage.setItem('surpluslink_token', data.token);
    localStorage.setItem('surpluslink_user', JSON.stringify(data));
    setToken(data.token);
    setUser(data);
    return data;
  };

  /**
   * Register action: creates new user, stores token + user.
   */
  const register = async (userData) => {
    const { data } = await API.post('/auth/register', userData);
    localStorage.setItem('surpluslink_token', data.token);
    localStorage.setItem('surpluslink_user', JSON.stringify(data));
    setToken(data.token);
    setUser(data);
    return data;
  };

  /**
   * Logout action: clears all stored auth data.
   */
  const logout = () => {
    localStorage.removeItem('surpluslink_token');
    localStorage.removeItem('surpluslink_user');
    setToken(null);
    setUser(null);
  };

  /**
   * Set auth state from a password reset response (auto-login after reset).
   */
  const setAuthFromReset = (data) => {
    localStorage.setItem('surpluslink_token', data.token);
    localStorage.setItem('surpluslink_user', JSON.stringify(data));
    setToken(data.token);
    setUser(data);
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    setAuthFromReset,
    isAuthenticated: !!user,
    isDonor: user?.role === 'donor',
    isNgo: user?.role === 'ngo',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
