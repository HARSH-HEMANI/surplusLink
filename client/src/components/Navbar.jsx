/**
 * Navbar Component
 * 
 * Responsive top navigation bar with:
 * - SurplusLink logo/brand
 * - Navigation links (conditional based on auth state and role)
 * - Mobile hamburger menu
 * - User greeting + logout button when authenticated
 */

import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiLogOut, FiUser } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

const Navbar = () => {
  const { user, isAuthenticated, isDonor, isNgo, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  // Determine which nav links to show based on auth state and role
  const getNavLinks = () => {
    if (!isAuthenticated) {
      return [
        { to: '/', label: 'Home' },
        { to: '/browse', label: 'Browse Surplus' },
        { to: '/impact', label: 'Impact' },
      ];
    }

    if (isDonor) {
      return [
        { to: '/donor/dashboard', label: 'Dashboard' },
        { to: '/post-surplus', label: 'Post Surplus' },
        { to: '/activity', label: 'My Activity' },
        { to: '/impact', label: 'Impact' },
      ];
    }

    // NGO links
    return [
      { to: '/ngo/dashboard', label: 'Dashboard' },
      { to: '/browse', label: 'Browse Surplus' },
      { to: '/activity', label: 'My Activity' },
      { to: '/impact', label: 'Impact' },
    ];
  };

  const navLinks = getNavLinks();

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-inner container">
        {/* Logo */}
        <Link to="/" className="navbar-brand" id="nav-logo">
          <HiOutlineSparkles className="navbar-brand-icon" />
          <span>SurplusLink</span>
        </Link>

        {/* Desktop Links */}
        <div className="navbar-links hide-mobile">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar-link ${location.pathname === link.to ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Auth */}
        <div className="navbar-auth hide-mobile">
          {isAuthenticated ? (
            <div className="navbar-user">
              <Link to="/profile" className="navbar-user-info" id="nav-profile-link">
                <FiUser />
                <span>{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="btn btn-sm btn-outline" id="nav-logout-btn">
                <FiLogOut />
                Logout
              </button>
            </div>
          ) : (
            <div className="navbar-auth-btns">
              <Link to="/login" className="btn btn-sm btn-outline" id="nav-login-btn">
                Log In
              </Link>
              <Link to="/signup" className="btn btn-sm btn-primary" id="nav-signup-btn">
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="navbar-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          id="nav-mobile-toggle"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="navbar-mobile" id="nav-mobile-menu">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar-mobile-link ${location.pathname === link.to ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="navbar-mobile-divider" />
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="navbar-mobile-link" onClick={() => setMobileOpen(false)}>
                <FiUser /> Profile
              </Link>
              <button onClick={handleLogout} className="navbar-mobile-link logout">
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline" onClick={() => setMobileOpen(false)} style={{ width: '100%' }}>
                Log In
              </Link>
              <Link to="/signup" className="btn btn-primary" onClick={() => setMobileOpen(false)} style={{ width: '100%' }}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--navbar-height);
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-color);
          z-index: 1000;
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-xl);
          font-weight: 800;
          color: var(--forest-green);
          transition: opacity var(--transition-fast);
        }

        .navbar-brand:hover {
          opacity: 0.85;
        }

        .navbar-brand-icon {
          font-size: 1.6rem;
          color: var(--vibrant-green);
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }

        .navbar-link {
          padding: var(--space-2) var(--space-4);
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--text-secondary);
          border-radius: var(--border-radius-sm);
          transition: all var(--transition-fast);
        }

        .navbar-link:hover {
          color: var(--forest-green);
          background: var(--mint-light);
        }

        .navbar-link.active {
          color: var(--forest-green);
          background: var(--mint);
          font-weight: 600;
        }

        .navbar-auth {
          display: flex;
          align-items: center;
        }

        .navbar-auth-btns {
          display: flex;
          gap: var(--space-3);
        }

        .navbar-user {
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }

        .navbar-user-info {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--forest-green);
          padding: var(--space-2) var(--space-3);
          border-radius: var(--border-radius-sm);
          transition: background var(--transition-fast);
        }

        .navbar-user-info:hover {
          background: var(--mint-light);
        }

        .navbar-toggle {
          display: none;
          color: var(--forest-green);
          padding: var(--space-2);
        }

        .navbar-mobile {
          position: absolute;
          top: var(--navbar-height);
          left: 0;
          right: 0;
          background: var(--white);
          border-bottom: 1px solid var(--border-color);
          padding: var(--space-4) var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          animation: fadeIn 0.2s ease-out;
          box-shadow: var(--shadow-lg);
        }

        .navbar-mobile-link {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          font-size: var(--font-size-base);
          font-weight: 500;
          color: var(--text-secondary);
          border-radius: var(--border-radius-sm);
          transition: all var(--transition-fast);
        }

        .navbar-mobile-link:hover,
        .navbar-mobile-link.active {
          color: var(--forest-green);
          background: var(--mint-light);
        }

        .navbar-mobile-link.logout {
          color: var(--status-danger);
        }

        .navbar-mobile-divider {
          height: 1px;
          background: var(--border-color);
          margin: var(--space-2) 0;
        }

        @media (max-width: 768px) {
          .navbar-toggle {
            display: block;
          }
          .hide-mobile {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
