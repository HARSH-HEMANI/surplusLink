/**
 * Signup Page
 * 
 * Role-based registration form (Food Donor or NGO Partner).
 * Includes name, email, password, organization, and phone fields.
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiPhone, FiBriefcase, FiUserPlus } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'donor',
    organization: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword, role, organization, phone } = formData;

    if (!name || !email || !password) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const data = await register({ name, email, password, role, organization, phone });
      toast.success('Account created successfully!');
      navigate(data.role === 'donor' ? '/donor/dashboard' : '/ngo/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page page-wrapper" id="signup-page">
      <div className="auth-container">
        {/* Left decorative panel */}
        <div className="auth-hero">
          <div className="auth-hero-content">
            <HiOutlineSparkles className="auth-hero-icon" />
            <h2>Join SurplusLink</h2>
            <p>Create your account and start making an impact. Connect with your community to reduce food waste.</p>
          </div>
        </div>

        {/* Signup form */}
        <div className="auth-form-wrapper">
          <form onSubmit={handleSubmit} className="auth-form" id="signup-form">
            <h2 className="auth-form-title">Create Account</h2>
            <p className="auth-form-subtitle">Join our community of food donors and NGOs</p>

            {/* Role Selection */}
            <div className="role-selector" id="role-selector">
              <button
                type="button"
                className={`role-option ${formData.role === 'donor' ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, role: 'donor' })}
                id="role-donor-btn"
              >
                <span className="role-emoji">🍽️</span>
                <span className="role-label">Food Donor</span>
                <span className="role-desc">Restaurant, Bakery, Grocer</span>
              </button>
              <button
                type="button"
                className={`role-option ${formData.role === 'ngo' ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, role: 'ngo' })}
                id="role-ngo-btn"
              >
                <span className="role-emoji">🤝</span>
                <span className="role-label">NGO Partner</span>
                <span className="role-desc">Non-profit Organization</span>
              </button>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signup-name"><FiUser /> Full Name *</label>
              <input type="text" id="signup-name" name="name" className="form-input" placeholder="Your full name" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signup-email"><FiMail /> Email *</label>
              <input type="email" id="signup-email" name="email" className="form-input" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="signup-password"><FiLock /> Password *</label>
                <input type="password" id="signup-password" name="password" className="form-input" placeholder="Min. 6 characters" value={formData.password} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-confirm">Confirm Password *</label>
                <input type="password" id="signup-confirm" name="confirmPassword" className="form-input" placeholder="Repeat password" value={formData.confirmPassword} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="signup-org"><FiBriefcase /> Organization</label>
                <input type="text" id="signup-org" name="organization" className="form-input" placeholder="Organization name" value={formData.organization} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="signup-phone"><FiPhone /> Phone</label>
                <input type="tel" id="signup-phone" name="phone" className="form-input" placeholder="+91 98765 43210" value={formData.phone} onChange={handleChange} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" id="signup-submit-btn" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Creating account...' : <><FiUserPlus /> Create Account</>}
            </button>

            <p className="auth-switch">
              Already have an account?{' '}
              <Link to="/login" className="auth-switch-link">Sign in here</Link>
            </p>
          </form>
        </div>
      </div>

      <style>{`
        .role-selector {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3);
          margin-bottom: var(--space-6);
        }

        .role-option {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-1);
          padding: var(--space-4);
          border: 2px solid var(--border-color);
          border-radius: var(--border-radius);
          cursor: pointer;
          transition: all var(--transition-fast);
          background: var(--white);
        }

        .role-option:hover {
          border-color: var(--forest-green-light);
          background: var(--mint-light);
        }

        .role-option.active {
          border-color: var(--vibrant-green);
          background: var(--mint-light);
          box-shadow: 0 0 0 3px rgba(112, 224, 0, 0.15);
        }

        .role-emoji { font-size: 1.5rem; }
        .role-label { font-weight: 700; font-size: var(--font-size-sm); color: var(--text-primary); }
        .role-desc { font-size: var(--font-size-xs); color: var(--text-muted); }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
        }

        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }

        /* Reuse auth styles from Login */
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
          grid-template-columns: 1fr 1.3fr;
          max-width: 960px;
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
        .auth-hero-content { text-align: center; color: var(--white); }
        .auth-hero-icon { font-size: 3rem; color: var(--vibrant-green); margin-bottom: var(--space-6); }
        .auth-hero-content h2 { color: var(--white); margin-bottom: var(--space-4); }
        .auth-hero-content p { color: rgba(255,255,255,0.75); line-height: 1.7; }
        .auth-form-wrapper { padding: var(--space-10); display: flex; align-items: center; }
        .auth-form { width: 100%; }
        .auth-form-title { margin-bottom: var(--space-2); }
        .auth-form-subtitle { color: var(--text-muted); font-size: var(--font-size-sm); margin-bottom: var(--space-6); }
        .auth-form .form-label { display: flex; align-items: center; gap: var(--space-2); }
        .auth-switch { text-align: center; margin-top: var(--space-6); font-size: var(--font-size-sm); color: var(--text-muted); }
        .auth-switch-link { color: var(--forest-green); font-weight: 600; text-decoration: underline; }

        @media (max-width: 768px) {
          .auth-container { grid-template-columns: 1fr; }
          .auth-hero { padding: var(--space-8); }
          .auth-form-wrapper { padding: var(--space-6); }
        }
      `}</style>
    </div>
  );
};

export default Signup;
