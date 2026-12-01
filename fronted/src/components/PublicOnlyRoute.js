import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getRoleHomePath } from '../utils/rbac';
import LoadingSpinner from './LoadingSpinner';

/**
 * PublicOnlyRoute
 * Restricts authenticated users from accessing public-only pages like the Home, Login, and Register pages.
 * Redirects each authenticated role to its dedicated dashboard (/customer/dashboard, /worker/dashboard, or /admin).
 */
const PublicOnlyRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (user) {
    return <Navigate to={getRoleHomePath(user.role)} replace />;
  }

  return children;
};

export default PublicOnlyRoute;
