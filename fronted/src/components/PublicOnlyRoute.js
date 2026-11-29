import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

/**
 * PublicOnlyRoute
 * Restricts authenticated users from accessing public-only pages like the Home Page.
 * When any user logs in, they cannot access the Home Page until they log out.
 * Instead, they are automatically redirected to their appropriate portal (/admin or /dashboard).
 */
const PublicOnlyRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }

  return children;
};

export default PublicOnlyRoute;
