/**
 * Footer Component
 * 
 * Site-wide footer with brand, navigation links,
 * and copyright information.
 */

import { Link } from 'react-router-dom';
import { HiOutlineSparkles } from 'react-icons/hi';

const Footer = () => {
  return (
    <footer className="footer" id="main-footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <HiOutlineSparkles className="footer-logo-icon" />
              <span>SurplusLink</span>
            </Link>
            <p className="footer-tagline">
              Connecting surplus with purpose. Reducing waste, feeding communities.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links-group">
            <h4 className="footer-heading">Platform</h4>
            <Link to="/browse" className="footer-link">Browse Surplus</Link>
            <Link to="/impact" className="footer-link">Our Impact</Link>
            <Link to="/signup" className="footer-link">Join Us</Link>
          </div>

          {/* About Links */}
          <div className="footer-links-group">
            <h4 className="footer-heading">About</h4>
            <span className="footer-link">How It Works</span>
            <span className="footer-link">Partners</span>
            <span className="footer-link">Contact</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} SurplusLink. Curation for Sustainability.</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--forest-green);
          color: var(--text-inverse);
          padding: var(--space-16) 0 var(--space-8);
          margin-top: var(--space-20);
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: var(--space-12);
          margin-bottom: var(--space-12);
        }

        .footer-brand {
          max-width: 320px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-xl);
          font-weight: 800;
          color: var(--white);
          margin-bottom: var(--space-4);
        }

        .footer-logo-icon {
          color: var(--vibrant-green);
          font-size: 1.6rem;
        }

        .footer-tagline {
          font-size: var(--font-size-sm);
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.6;
        }

        .footer-links-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .footer-heading {
          font-size: var(--font-size-sm);
          font-weight: 700;
          color: var(--vibrant-green);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: var(--space-2);
        }

        .footer-link {
          font-size: var(--font-size-sm);
          color: rgba(255, 255, 255, 0.7);
          transition: color var(--transition-fast);
          cursor: pointer;
        }

        .footer-link:hover {
          color: var(--vibrant-green);
        }

        .footer-bottom {
          padding-top: var(--space-8);
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          text-align: center;
          font-size: var(--font-size-sm);
          color: rgba(255, 255, 255, 0.5);
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: var(--space-8);
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
