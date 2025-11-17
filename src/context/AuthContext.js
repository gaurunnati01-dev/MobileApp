import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import {
  Person,
  Lock,
  Email,
  Phone,
  LocationOn,
  Badge,
  Security,
  VerifiedUser,
  Error as ErrorIcon,
} from '@mui/icons-material';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Clear error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        // Verify token and get user data
        const response = await axios.get('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(response.data);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('token');
      setError('Session expired. Please login again.');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });
      
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setUser(user);
      return user;
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.post('http://localhost:5000/api/auth/register', userData);
      
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setUser(user);
      return user;
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setError(null);
  };

  const updateProfile = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      
      const token = localStorage.getItem('token');
      const response = await axios.put('http://localhost:5000/api/auth/profile', userData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setUser(response.data);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Profile update failed.';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      setLoading(true);
      setError(null);
      
      const token = localStorage.getItem('token');
      await axios.put('http://localhost:5000/api/auth/password', {
        currentPassword,
        newPassword
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      return true;
    } catch (error) {
      const message = error.response?.data?.message || 'Password change failed.';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email) => {
    try {
      setLoading(true);
      setError(null);
      
      await axios.post('http://localhost:5000/api/auth/reset-password', { email });
      return true;
    } catch (error) {
      const message = error.response?.data?.message || 'Password reset failed.';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const isAuthenticated = () => {
    return !!user;
  };

  const hasRole = (role) => {
    return user?.role === role;
  };

  // Form field configurations with icons
  const loginFields = [
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      icon: <Email />,
      required: true,
      autoComplete: 'email'
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      icon: <Lock />,
      required: true,
      autoComplete: 'current-password'
    }
  ];

  const registerFields = [
    {
      name: 'firstName',
      label: 'First Name',
      type: 'text',
      icon: <Person />,
      required: true,
      autoComplete: 'given-name'
    },
    {
      name: 'lastName',
      label: 'Last Name',
      type: 'text',
      icon: <Badge />,
      required: true,
      autoComplete: 'family-name'
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      icon: <Email />,
      required: true,
      autoComplete: 'email'
    },
    {
      name: 'phone',
      label: 'Phone Number',
      type: 'tel',
      icon: <Phone />,
      required: true,
      autoComplete: 'tel'
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      icon: <Lock />,
      required: true,
      autoComplete: 'new-password'
    },
    {
      name: 'confirmPassword',
      label: 'Confirm Password',
      type: 'password',
      icon: <Security />,
      required: true,
      autoComplete: 'new-password'
    }
  ];

  const profileFields = [
    {
      name: 'firstName',
      label: 'First Name',
      type: 'text',
      icon: <Person />,
      required: true,
      autoComplete: 'given-name'
    },
    {
      name: 'lastName',
      label: 'Last Name',
      type: 'text',
      icon: <Badge />,
      required: true,
      autoComplete: 'family-name'
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      icon: <Email />,
      required: true,
      autoComplete: 'email',
      disabled: true // Email usually can't be changed
    },
    {
      name: 'phone',
      label: 'Phone Number',
      type: 'tel',
      icon: <Phone />,
      required: true,
      autoComplete: 'tel'
    },
    {
      name: 'address',
      label: 'Address',
      type: 'text',
      icon: <LocationOn />,
      multiline: true,
      rows: 3,
      autoComplete: 'street-address'
    }
  ];

  const passwordFields = [
    {
      name: 'currentPassword',
      label: 'Current Password',
      type: 'password',
      icon: <Lock />,
      required: true,
      autoComplete: 'current-password'
    },
    {
      name: 'newPassword',
      label: 'New Password',
      type: 'password',
      icon: <Security />,
      required: true,
      autoComplete: 'new-password'
    },
    {
      name: 'confirmPassword',
      label: 'Confirm New Password',
      type: 'password',
      icon: <VerifiedUser />,
      required: true,
      autoComplete: 'new-password'
    }
  ];

  return (
    <AuthContext.Provider value={{
      // State
      user,
      loading,
      error,
      
      // Actions
      login,
      register,
      logout,
      updateProfile,
      changePassword,
      resetPassword,
      checkAuthStatus,
      
      // Utilities
      isAuthenticated,
      hasRole,
      clearError: () => setError(null),
      setError,
      
      // Form configurations with icons
      loginFields,
      registerFields,
      profileFields,
      passwordFields,
      
      // Icons for UI components
      authIcons: {
        user: <Person />,
        lock: <Lock />,
        email: <Email />,
        phone: <Phone />,
        location: <LocationOn />,
        badge: <Badge />,
        security: <Security />,
        verified: <VerifiedUser />,
        error: <ErrorIcon />
      }
    }}>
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

// Custom hook for form handling
export const useAuthForm = (formType) => {
  const { loginFields, registerFields, profileFields, passwordFields } = useAuth();
  
  const getFormFields = () => {
    switch (formType) {
      case 'login':
        return loginFields;
      case 'register':
        return registerFields;
      case 'profile':
        return profileFields;
      case 'password':
        return passwordFields;
      default:
        return [];
    }
  };

  const getInitialValues = () => {
    const fields = getFormFields();
    const initialValues = {};
    fields.forEach(field => {
      initialValues[field.name] = '';
    });
    return initialValues;
  };

  return {
    fields: getFormFields(),
    initialValues: getInitialValues()
  };
};