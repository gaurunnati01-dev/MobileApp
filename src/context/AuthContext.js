import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API_BASE = process.env.REACT_APP_API_URL || '';
const SESSION_KEY = 'ugaurActiveSession';
const ACCOUNTS_KEY = 'ugaurLocalAccounts';

const DEMO_ACCOUNT = {
  id: 'usr-demo-ugaur',
  name: 'Ananya Verma (Demo)',
  email: 'demo@ugaur.in',
  phone: '9876543210',
  role: 'customer',
};

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => readJson(SESSION_KEY, null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(null), 5000);
    return () => clearTimeout(timer);
  }, [error]);

  useEffect(() => {
    const verifyRemoteSession = async () => {
      const token = localStorage.getItem('token');
      if (!API_BASE || !token) return;
      try {
        const response = await axios.get(`${API_BASE}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data);
      } catch {
        localStorage.removeItem('token');
      }
    };
    verifyRemoteSession();
  }, []);

  const persistSession = (account) => {
    const safeUser = {
      id: account.id || `usr-${Date.now()}`,
      name: account.name,
      email: account.email,
      phone: account.phone || '',
      role: account.role || 'customer',
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    setUser(safeUser);
    return safeUser;
  };

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    const cleanEmail = String(email || '').trim().toLowerCase();
    try {
      if (API_BASE) {
        const response = await axios.post(`${API_BASE}/api/auth/login`, { email: cleanEmail, password });
        const { token, user: apiUser } = response.data;
        if (token) localStorage.setItem('token', token);
        return persistSession(apiUser);
      }

      if (cleanEmail === DEMO_ACCOUNT.email && password === 'Demo@1234') {
        return persistSession(DEMO_ACCOUNT);
      }

      const accounts = readJson(ACCOUNTS_KEY, []);
      const found = accounts.find((a) => a.email === cleanEmail && a.password === password);
      if (!found) {
        throw new Error('Invalid email or password. Try the 1-click Demo Shopper login or register.');
      }
      return persistSession(found);
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Login failed. Please try again.';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const loginDemoUser = () => {
    setError(null);
    return persistSession(DEMO_ACCOUNT);
  };

  const register = async (userData) => {
    setLoading(true);
    setError(null);
    const cleanEmail = String(userData.email || '').trim().toLowerCase();
    try {
      if (API_BASE) {
        const response = await axios.post(`${API_BASE}/api/auth/register`, {
          ...userData,
          email: cleanEmail,
        });
        const { token, user: apiUser } = response.data;
        if (token) localStorage.setItem('token', token);
        return persistSession(apiUser);
      }

      const accounts = readJson(ACCOUNTS_KEY, []);
      if (accounts.some((a) => a.email === cleanEmail)) {
        throw new Error('An account with this email already exists. Please sign in.');
      }
      const created = {
        id: `usr-${Date.now()}`,
        name: userData.name.trim(),
        email: cleanEmail,
        phone: userData.phone || '',
        password: userData.password,
        role: 'customer',
      };
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, created]));
      return persistSession(created);
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Registration failed. Please try again.';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        loginDemoUser,
        register,
        logout,
        isAuthenticated: () => !!user,
        hasRole: (role) => user?.role === role,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
