/**
 * Forgot Password Page
 * 
 * Directly resets password given an email and a new password.
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiCheck, FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await API.post('/auth/forgot-password', { email, password });
      toast.success('Password updated successfully!');
      navigate('/login');
    } catch (error) {
      const msg = error.response?.data?.message || 'Something went wrong';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page page-wrapper" id="forgot-password-page">
      <div className="forgot-card">
        {/* Request Form */}
        <div className="forgot-icon-wrap">
          <HiOutlineSparkles className="forgot-icon" />
        </div>
        <h2>Reset Password</h2>
        <p className="text-muted" style={{ marginBottom: 'var(--space-8)', textAlign: 'center' }}>
          Enter your email address and a new password.
        </p>

        {error && (
          <div className="reset-error">
            <FiAlertCircle /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} id="forgot-password-form">
          <div className="form-group">
            <label className="form-label" htmlFor="forgot-email">
              <FiMail /> Email Address
            </label>
            <input
              type="email"
              id="forgot-email"
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reset-password">
              <FiLock /> New Password
            </label>
            <input
              type="password"
              id="reset-password"
              className="form-input"
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reset-confirm">
              <FiLock /> Confirm Password
            </label>
            <input
              type="password"
              id="reset-confirm"
              className="form-input"
              placeholder="Repeat your new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {/* Password strength indicator */}
          {password.length > 0 && (
            <div className="password-strength">
              <div className="strength-bar">
                <div
                  className={`strength-fill ${
                    password.length >= 10 ? 'strong' :
                    password.length >= 6 ? 'medium' : 'weak'
                  }`}
                  style={{
                    width: password.length >= 10 ? '100%' :
                           password.length >= 6 ? '60%' : '30%'
                  }}
                />
              </div>
              <span className="strength-label text-sm">
                {password.length >= 10 ? 'Strong' :
                 password.length >= 6 ? 'Medium' : 'Too short'}
              </span>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            id="forgot-submit-btn"
            style={{ width: '100%', marginTop: 'var(--space-4)' }}
            disabled={loading}
          >
            {loading ? 'Updating...' : <><FiCheck /> Reset Password</>}
          </button>
        </form>

        <div className="forgot-footer">
          <Link to="/login" className="back-to-login">
            <FiArrowLeft /> Back to Sign In
          </Link>
        </div>
      </div>

      <style>{`
        .forgot-card {
          width: 100%;
          max-width: 460px;
          background: var(--white);
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-xl);
          padding: var(--space-12);
          animation: scaleIn 0.4s ease-out;
        }

        .forgot-card h2 {
          text-align: center;
          margin-bottom: var(--space-3);
        }

        .forgot-icon-wrap {
          display: flex;
          justify-content: center;
          margin-bottom: var(--space-6);
        }

        .forgot-icon {
          font-size: 3rem;
          color: var(--vibrant-green);
          background: var(--mint);
          padding: var(--space-4);
          border-radius: 50%;
        }

        .reset-error {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-4);
          background: #FED7D7;
          color: #9B2C2C;
          border-radius: var(--border-radius-sm);
          font-size: var(--font-size-sm);
          font-weight: 500;
          margin-bottom: var(--space-6);
          animation: fadeIn 0.3s ease-out;
        }

        .password-strength {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          margin-bottom: var(--space-2);
        }

        .strength-bar {
          flex: 1;
          height: 6px;
          background: var(--border-color);
          border-radius: 3px;
          overflow: hidden;
        }

        .strength-fill {
          height: 100%;
          border-radius: 3px;
          transition: width 0.3s ease, background 0.3s ease;
        }

        .strength-fill.weak { background: var(--status-danger); }
        .strength-fill.medium { background: var(--status-warning); }
        .strength-fill.strong { background: var(--status-success); }

        .strength-label {
          color: var(--text-muted);
          white-space: nowrap;
        }

        .forgot-footer {
          margin-top: var(--space-8);
          text-align: center;
        }

        .back-to-login {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--forest-green);
          transition: opacity var(--transition-fast);
        }

        .back-to-login:hover {
          opacity: 0.7;
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        @media (max-width: 480px) {
          .forgot-card {
            padding: var(--space-8);
          }
        }
      `}</style>
    </div>
  );
};

export default ForgotPassword;
