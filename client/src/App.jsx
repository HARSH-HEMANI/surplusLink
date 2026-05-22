/**
 * App Component — Root Routing Configuration
 *
 * Defines all application routes using React Router v6.
 * Routes are organized into:
 *   - Public routes (landing, browse, impact, auth)
 *   - Protected routes for donors
 *   - Protected routes for NGOs
 *   - Shared protected routes (activity, profile)
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import DonorDashboard from './pages/DonorDashboard';
import NgoDashboard from './pages/NgoDashboard';
import PostSurplus from './pages/PostSurplus';
import BrowseSurplus from './pages/BrowseSurplus';
import RequestDetails from './pages/RequestDetails';
import Activity from './pages/Activity';
import Profile from './pages/Profile';
import Impact from './pages/Impact';

function App() {
  const { isAuthenticated, isDonor, loading } = useAuth();

  // Show a minimal loading state while auth is being resolved
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: 'var(--off-white)',
      }}>
        <div style={{
          width: 40,
          height: 40,
          border: '4px solid var(--border-color)',
          borderTopColor: 'var(--vibrant-green)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }} />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <Routes>
        {/* ─── Public Routes ─── */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={
          isAuthenticated
            ? <Navigate to={isDonor ? '/donor/dashboard' : '/ngo/dashboard'} />
            : <Login />
        } />
        <Route path="/signup" element={
          isAuthenticated
            ? <Navigate to={isDonor ? '/donor/dashboard' : '/ngo/dashboard'} />
            : <Signup />
        } />
        <Route path="/browse" element={<BrowseSurplus />} />
        <Route path="/surplus/:id" element={<RequestDetails />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* ─── Donor Protected Routes ─── */}
        <Route element={<ProtectedRoute roles={['donor']} />}>
          <Route path="/donor/dashboard" element={<DonorDashboard />} />
          <Route path="/post-surplus" element={<PostSurplus />} />
        </Route>

        {/* ─── NGO Protected Routes ─── */}
        <Route element={<ProtectedRoute roles={['ngo']} />}>
          <Route path="/ngo/dashboard" element={<NgoDashboard />} />
        </Route>

        {/* ─── Shared Protected Routes ─── */}
        <Route element={<ProtectedRoute />}>
          <Route path="/activity" element={<Activity />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* ─── Fallback: Redirect unknown routes ─── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
