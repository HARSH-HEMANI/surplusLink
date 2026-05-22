/**
 * Login Page
 * 
 * Email/password login form with validation.
 * Redirects to the appropriate dashboard based on role after login.
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiLogIn } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const data = await login(email, password);
      toast.success(`Welcome back, ${data.name}!`);
      // Redirect to role-specific dashboard
      navigate(data.role === 'donor' ? '/donor/dashboard' : '/ngo/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page page-wrapper" id="login-page">
      <div className="auth-container">
        {/* Left decorative panel */}
        <div className="auth-hero">
          <div className="auth-hero-content">
            <HiOutlineSparkles className="auth-hero-icon" />
            <h2>Welcome Back</h2>
            <p>Log in to your SurplusLink account and continue making a difference in your community.</p>
          </div>
        </div>

        {/* Login form */}
        <div className="auth-form-wrapper">
          <form onSubmit={handleSubmit} className="auth-form" id="login-form">
            <h2 className="auth-form-title">Sign In</h2>
            <p className="auth-form-subtitle">Welcome back! Enter your credentials to continue</p>

            <div className="form-group">
              <label className="form-label" htmlFor="login-email">
                <FiMail /> Email Address
              </label>
              <input
                type="email"
                id="login-email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-password">
                <FiLock /> Password
              </label>
              <input
                type="password"
                id="login-password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div style={{ textAlign: 'right', marginBottom: 'var(--space-2)' }}>
              <Link to="/forgot-password" className="auth-switch-link" id="forgot-password-link" style={{ fontSize: 'var(--font-size-sm)' }}>
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              id="login-submit-btn"
              style={{ width: '100%', marginTop: 'var(--space-2)' }}
              disabled={loading}
            >
              {loading ? 'Signing in...' : <><FiLogIn /> Sign In</>}
            </button>

            <p className="auth-switch">
              Don't have an account?{' '}
              <Link to="/signup" className="auth-switch-link">Create one here</Link>
            </p>
          </form>
        </div>
      </div>

      <style>{`
        .auth-page {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: var(--mint-light);
          padding-bottom: var(--space-8);
        }

        .auth-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          max-width: 900px;
          width: 100%;
          background: var(--white);
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-xl);
          overflow: hidden;
          animation: scaleIn 0.4s ease-out;
        }

        .auth-hero {
          background: linear-gradient(160deg, var(--forest-green), var(--forest-green-light));
          padding: var(--space-12);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .auth-hero-content {
          text-align: center;
          color: var(--white);
        }

        .auth-hero-icon {
          font-size: 3rem;
          color: var(--vibrant-green);
          margin-bottom: var(--space-6);
        }

        .auth-hero-content h2 {
          color: var(--white);
          margin-bottom: var(--space-4);
        }

        .auth-hero-content p {
          color: rgba(255, 255, 255, 0.75);
          line-height: 1.7;
        }

        .auth-form-wrapper {
          padding: var(--space-12);
          display: flex;
          align-items: center;
        }

        .auth-form {
          width: 100%;
        }

        .auth-form-title {
          margin-bottom: var(--space-2);
        }

        .auth-form-subtitle {
          color: var(--text-muted);
          font-size: var(--font-size-sm);
          margin-bottom: var(--space-8);
        }

        .auth-form .form-label {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .auth-switch {
          text-align: center;
          margin-top: var(--space-6);
          font-size: var(--font-size-sm);
          color: var(--text-muted);
        }

        .auth-switch-link {
          color: var(--forest-green);
          font-weight: 600;
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .auth-container {
            grid-template-columns: 1fr;
          }
          .auth-hero {
            padding: var(--space-8);
          }
          .auth-form-wrapper {
            padding: var(--space-8);
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
