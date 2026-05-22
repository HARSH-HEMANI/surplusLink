/**
 * Axios Instance
 * 
 * Centralized HTTP client with:
 * - Base URL pointing to the Express API
 * - Request interceptor to attach JWT token
 * - Response interceptor for expired token handling
 */

import axios from 'axios';

const API = axios.create({
  baseURL: '/api', // Proxied to http://localhost:5000/api by Vite
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * Attaches the JWT token from localStorage to every outgoing request.
 */
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('surpluslink_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor
 * If the server returns 401 (unauthorized), clear local storage
 * and redirect to login page.
 */
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('surpluslink_token');
      localStorage.removeItem('surpluslink_user');
      // Only redirect if not already on login/signup page
      if (!window.location.pathname.includes('/login') &&
          !window.location.pathname.includes('/signup')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default API;
