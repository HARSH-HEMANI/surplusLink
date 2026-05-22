/**
 * ProtectedRoute Component
 * 
 * Route guard that redirects unauthenticated users to login.
 * Optionally restricts access to specific roles (donor/ngo).
 * 
 * Usage:
 *   <Route element={<ProtectedRoute />}> ... </Route>
 *   <Route element={<ProtectedRoute roles={['donor']} />}> ... </Route>
 */

import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ roles }) => {
  const { isAuthenticated, user, loading } = useAuth();

  // Show loading spinner while auth state is being determined
  if (loading) {
    return (
      <div className="page-wrapper flex items-center justify-center">
        <div className="loading-spinner" />
        <style>{`
          .loading-spinner {
            width: 40px;
            height: 40px;
            border: 4px solid var(--border-color);
            border-top-color: var(--vibrant-green);
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // Not logged in → redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Role check: if roles are specified, verify user has the required role
  if (roles && !roles.includes(user?.role)) {
    // Redirect to appropriate dashboard if wrong role
    return <Navigate to={user?.role === 'donor' ? '/donor/dashboard' : '/ngo/dashboard'} replace />;
  }

  // Authorized → render the child route
  return <Outlet />;
};

export default ProtectedRoute;
