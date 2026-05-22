/**
 * TestimonialCard Component
 * 
 * Displays a community testimonial with quote, author, and role.
 * Used on the Landing page.
 */

import { FiStar } from 'react-icons/fi';

const TestimonialCard = ({ quote, author, role, rating = 5 }) => {
  return (
    <div className="testimonial-card card">
      <div className="testimonial-card-body card-body">
        <div className="testimonial-stars">
          {[...Array(rating)].map((_, i) => (
            <FiStar key={i} className="testimonial-star" />
          ))}
        </div>
        <p className="testimonial-quote">"{quote}"</p>
        <div className="testimonial-author">
          <div className="testimonial-avatar">
            {author?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <span className="testimonial-name">{author}</span>
            <span className="testimonial-role">{role}</span>
          </div>
        </div>
      </div>

      <style>{`
        .testimonial-card {
          height: 100%;
        }

        .testimonial-card-body {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          height: 100%;
        }

        .testimonial-stars {
          display: flex;
          gap: 2px;
        }

        .testimonial-star {
          color: var(--status-warning);
          fill: var(--status-warning);
          font-size: 1rem;
        }

        .testimonial-quote {
          font-size: var(--font-size-base);
          color: var(--text-secondary);
          line-height: 1.7;
          font-style: italic;
          flex: 1;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding-top: var(--space-4);
          border-top: 1px solid var(--border-color);
        }

        .testimonial-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--mint);
          color: var(--forest-green);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: var(--font-size-sm);
        }

        .testimonial-name {
          display: block;
          font-weight: 600;
          font-size: var(--font-size-sm);
          color: var(--text-primary);
        }

        .testimonial-role {
          display: block;
          font-size: var(--font-size-xs);
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

export default TestimonialCard;
