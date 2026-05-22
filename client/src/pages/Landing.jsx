/**
 * Landing Page
 * 
 * The public-facing home page for SurplusLink.
 * Sections: Hero, Impact Stats, How It Works, Testimonials, CTA.
 * Matches the Figma design with forest green + vibrant green palette.
 */

import { Link } from 'react-router-dom';
import TestimonialCard from '../components/TestimonialCard';
import { FiArrowRight, FiBox, FiBell, FiTruck, FiBarChart2 } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

const Landing = () => {
  // Testimonial data matching Figma design
  const testimonials = [
    {
      quote: "SurplusLink has transformed how we handle excess food. Instead of waste, we now feed families in need. The platform is incredibly easy to use.",
      author: "Priya Sharma",
      role: "Restaurant Owner, Green Garden Bistro",
      rating: 5,
    },
    {
      quote: "We receive real-time alerts whenever food is available nearby. It's made our collection process 3x more efficient and helped us serve more meals.",
      author: "Rahul Mehta",
      role: "Operations Head, Hope Kitchen NGO",
      rating: 5,
    },
    {
      quote: "The impact tracking gives us concrete data to share with our stakeholders. SurplusLink has become an essential part of our sustainability efforts.",
      author: "Anita Desai",
      role: "Bakery Owner, Sweet Delights",
      rating: 5,
    },
  ];

  return (
    <div className="landing-page page-wrapper" id="landing-page">
      {/* ─── Hero Section ─── */}
      <section className="hero" id="hero-section">
        <div className="container">
          <div className="hero-content animate-fade-in">
            <span className="hero-badge">
              <HiOutlineSparkles /> Making a Difference, One Meal at a Time
            </span>
            <h1 className="hero-title">
              Reduce Food Waste,<br />
              <span className="hero-title-accent">Feed The Hungry</span>
            </h1>
            <p className="hero-subtitle">
              SurplusLink removes the friction from food donation, creating a
              seamless logistics platform for the social sector. Connect with
              NGOs and redistribute surplus food in just a few taps.
            </p>
            <div className="hero-actions">
              <Link to="/signup" className="btn btn-accent btn-lg" id="hero-signup-btn">
                Get Started <FiArrowRight />
              </Link>
              <Link to="/browse" className="btn btn-outline btn-lg" id="hero-browse-btn">
                Browse Surplus
              </Link>
            </div>
          </div>
          <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="hero-card hero-card-1">
              <span className="hero-card-emoji">🥬</span>
              <span>Fresh Vegetables</span>
              <span className="badge badge-success">Available</span>
            </div>
            <div className="hero-card hero-card-2">
              <span className="hero-card-emoji">🍞</span>
              <span>Bakery Items</span>
              <span className="badge badge-success">Available</span>
            </div>
            <div className="hero-card hero-card-3">
              <span className="hero-card-emoji">🍲</span>
              <span>Cooked Meals</span>
              <span className="badge badge-warning">Expiring Soon</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Impact Stats Section ─── */}
      <section className="impact-stats section" id="impact-stats-section">
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: 'var(--space-3)' }}>
            Our Collective Footprint
          </h2>
          <p className="text-center text-muted" style={{ marginBottom: 'var(--space-12)', maxWidth: 600, margin: '0 auto var(--space-12)' }}>
            Together, we're building a community that turns surplus into sustenance
          </p>
          <div className="stats-grid stagger-children">
            <div className="stat-hero-card">
              <span className="stat-hero-value">1.2M+</span>
              <span className="stat-hero-label">Meals Saved</span>
              <span className="stat-hero-desc">Surplus food redistributed to communities</span>
            </div>
            <div className="stat-hero-card">
              <span className="stat-hero-value">450+</span>
              <span className="stat-hero-label">Active Partners</span>
              <span className="stat-hero-desc">Restaurants, bakeries & grocery stores</span>
            </div>
            <div className="stat-hero-card">
              <span className="stat-hero-value">850t</span>
              <span className="stat-hero-label">CO₂ Reduced</span>
              <span className="stat-hero-desc">Prevented from food decomposition</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="how-it-works section" id="how-it-works-section">
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: 'var(--space-3)' }}>
            A Seamless Ecosystem for Change
          </h2>
          <p className="text-center text-muted" style={{ marginBottom: 'var(--space-12)', maxWidth: 600, margin: '0 auto var(--space-12)' }}>
            Three simple steps that create real-world impact
          </p>
          <div className="steps-grid stagger-children">
            <div className="step-card">
              <div className="step-number">1</div>
              <div className="step-icon-wrap">
                <FiBox className="step-icon" />
              </div>
              <h3 className="step-title">List & Notify</h3>
              <p className="step-desc">
                Restaurants, hotels, and grocers list high-quality surplus
                food in a few taps. Our system instantly notifies nearby
                NGOs with matching needs.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <div className="step-icon-wrap">
                <FiTruck className="step-icon" />
              </div>
              <h3 className="step-title">Match & Pick Up</h3>
              <p className="step-desc">
                NGOs browse available listings, claim what they need, and
                coordinate pickup — all through the platform's streamlined
                logistics workflow.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <div className="step-icon-wrap">
                <FiBarChart2 className="step-icon" />
              </div>
              <h3 className="step-title">Track & Impact</h3>
              <p className="step-desc">
                Every donation is tracked and measured. See your real-time
                impact: meals served, CO₂ reduced, and communities reached
                — all on your dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="testimonials section" id="testimonials-section">
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: 'var(--space-3)' }}>
            Trusted by the Community
          </h2>
          <p className="text-center text-muted" style={{ marginBottom: 'var(--space-12)', maxWidth: 600, margin: '0 auto var(--space-12)' }}>
            Hear from the donors and NGOs transforming food waste into hope
          </p>
          <div className="grid grid-3 stagger-children">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="cta-section" id="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Join the Movement?</h2>
            <p>
              Whether you're a food business with surplus or an NGO serving communities,
              SurplusLink helps you make a real difference.
            </p>
            <div className="cta-actions">
              <Link to="/signup" className="btn btn-accent btn-lg" id="cta-signup-btn">
                Start Donating <FiArrowRight />
              </Link>
              <Link to="/signup" className="btn btn-outline btn-lg" id="cta-ngo-btn" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'white' }}>
                Join as NGO Partner
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* ─── Hero ─── */
        .hero {
          padding: var(--space-20) 0 var(--space-16);
          background: linear-gradient(160deg, var(--mint-light) 0%, var(--white) 50%, var(--mint) 100%);
          overflow: hidden;
        }

        .hero .container {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: var(--space-12);
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: var(--mint);
          color: var(--forest-green);
          border-radius: var(--border-radius-full);
          font-size: var(--font-size-sm);
          font-weight: 600;
          margin-bottom: var(--space-6);
        }

        .hero-title {
          font-size: clamp(2.2rem, 5vw, 3.8rem);
          font-weight: 900;
          line-height: 1.1;
          color: var(--forest-green);
          margin-bottom: var(--space-6);
        }

        .hero-title-accent {
          background: linear-gradient(135deg, var(--vibrant-green), var(--forest-green-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: var(--font-size-lg);
          color: var(--text-secondary);
          line-height: 1.7;
          max-width: 520px;
          margin-bottom: var(--space-8);
        }

        .hero-actions {
          display: flex;
          gap: var(--space-4);
          flex-wrap: wrap;
        }

        .hero-visual {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          padding: var(--space-8);
        }

        .hero-card {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-4) var(--space-5);
          background: var(--white);
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-md);
          font-weight: 500;
          font-size: var(--font-size-sm);
          transform-origin: left center;
          animation: slideRight 0.8s ease-out forwards;
        }

        .hero-card-1 { animation-delay: 0.2s; opacity: 0; }
        .hero-card-2 { animation-delay: 0.4s; opacity: 0; margin-left: var(--space-8); }
        .hero-card-3 { animation-delay: 0.6s; opacity: 0; margin-left: var(--space-4); }

        @keyframes slideRight {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .hero-card-emoji {
          font-size: 1.5rem;
        }

        .hero-card .badge {
          margin-left: auto;
        }

        /* ─── Impact Stats ─── */
        .impact-stats {
          background: var(--white);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-8);
        }

        .stat-hero-card {
          text-align: center;
          padding: var(--space-10) var(--space-6);
          background: linear-gradient(135deg, var(--mint-light), var(--mint));
          border-radius: var(--border-radius-lg);
          transition: transform var(--transition-base);
        }

        .stat-hero-card:hover {
          transform: translateY(-4px);
        }

        .stat-hero-value {
          display: block;
          font-size: var(--font-size-4xl);
          font-weight: 900;
          color: var(--forest-green);
          margin-bottom: var(--space-2);
        }

        .stat-hero-label {
          display: block;
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: var(--forest-green-light);
          margin-bottom: var(--space-2);
        }

        .stat-hero-desc {
          display: block;
          font-size: var(--font-size-sm);
          color: var(--text-muted);
        }

        /* ─── How It Works ─── */
        .how-it-works {
          background: var(--mint-light);
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-8);
        }

        .step-card {
          position: relative;
          padding: var(--space-10) var(--space-6);
          background: var(--white);
          border-radius: var(--border-radius-lg);
          text-align: center;
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
        }

        .step-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
        }

        .step-number {
          position: absolute;
          top: -16px;
          left: 50%;
          transform: translateX(-50%);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--vibrant-green);
          color: var(--forest-green);
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--font-size-sm);
        }

        .step-icon-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
          border-radius: var(--border-radius);
          background: var(--mint);
          margin: 0 auto var(--space-5);
        }

        .step-icon {
          font-size: 1.6rem;
          color: var(--forest-green);
        }

        .step-title {
          font-size: var(--font-size-xl);
          margin-bottom: var(--space-3);
        }

        .step-desc {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          line-height: 1.7;
        }

        /* ─── CTA ─── */
        .cta-section {
          padding: var(--space-20) 0;
        }

        .cta-card {
          padding: var(--space-16) var(--space-12);
          background: linear-gradient(135deg, var(--forest-green), var(--forest-green-light));
          border-radius: var(--border-radius-lg);
          text-align: center;
          color: var(--white);
        }

        .cta-card h2 {
          color: var(--white);
          margin-bottom: var(--space-4);
        }

        .cta-card p {
          font-size: var(--font-size-lg);
          color: rgba(255, 255, 255, 0.8);
          max-width: 600px;
          margin: 0 auto var(--space-8);
        }

        .cta-actions {
          display: flex;
          justify-content: center;
          gap: var(--space-4);
          flex-wrap: wrap;
        }

        /* ─── Responsive ─── */
        @media (max-width: 1024px) {
          .hero .container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-subtitle { margin: 0 auto var(--space-8); }
          .hero-actions { justify-content: center; }
          .hero-visual { display: none; }
          .stats-grid, .steps-grid {
            grid-template-columns: 1fr;
            max-width: 500px;
            margin: 0 auto;
          }
        }

        @media (max-width: 768px) {
          .hero { padding: var(--space-12) 0; }
          .cta-card { padding: var(--space-10) var(--space-6); }
        }
      `}</style>
    </div>
  );
};

export default Landing;
