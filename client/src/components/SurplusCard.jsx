/**
 * SurplusCard Component
 * 
 * Displays a surplus food item in a card format.
 * Used in the browse grid and dashboard listings.
 */

import { Link } from 'react-router-dom';
import { getCategoryEmoji, formatDate, truncate, getStatusInfo } from '../utils/helpers';
import { FiClock, FiMapPin } from 'react-icons/fi';

const SurplusCard = ({ item }) => {
  const statusInfo = getStatusInfo(item.status);

  return (
    <Link to={`/surplus/${item._id}`} className="surplus-card card" id={`surplus-${item._id}`}>
      {/* Image */}
      <div className="surplus-card-img">
        {item.images && item.images.length > 0 ? (
          <img src={item.images[0]} alt={item.title} />
        ) : (
          <div className="surplus-card-img-placeholder">
            <span>{getCategoryEmoji(item.category)}</span>
          </div>
        )}
        <span className={`badge ${statusInfo.className} surplus-card-badge`}>
          {statusInfo.label}
        </span>
      </div>

      {/* Content */}
      <div className="surplus-card-body">
        <div className="surplus-card-category">
          {getCategoryEmoji(item.category)} {item.category}
        </div>
        <h3 className="surplus-card-title">{truncate(item.title, 50)}</h3>
        <p className="surplus-card-desc">{truncate(item.description, 80)}</p>

        <div className="surplus-card-meta">
          <span className="surplus-card-meta-item">
            <FiClock />
            Expires {formatDate(item.expiryDate)}
          </span>
          {item.location?.address && (
            <span className="surplus-card-meta-item">
              <FiMapPin />
              {truncate(item.location.address, 25)}
            </span>
          )}
        </div>

        <div className="surplus-card-footer">
          <span className="surplus-card-qty">{item.quantity}</span>
          {item.donor && (
            <span className="surplus-card-donor">by {item.donor.organization || item.donor.name}</span>
          )}
        </div>
      </div>

      <style>{`
        .surplus-card {
          display: flex;
          flex-direction: column;
          cursor: pointer;
          text-decoration: none;
        }

        .surplus-card-img {
          position: relative;
          height: 180px;
          overflow: hidden;
          background: var(--mint-light);
        }

        .surplus-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }

        .surplus-card:hover .surplus-card-img img {
          transform: scale(1.05);
        }

        .surplus-card-img-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          font-size: 3rem;
          background: linear-gradient(135deg, var(--mint) 0%, var(--mint-light) 100%);
        }

        .surplus-card-badge {
          position: absolute;
          top: var(--space-3);
          right: var(--space-3);
        }

        .surplus-card-body {
          padding: var(--space-5);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          flex: 1;
        }

        .surplus-card-category {
          font-size: var(--font-size-xs);
          font-weight: 600;
          color: var(--forest-green-light);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .surplus-card-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.3;
        }

        .surplus-card-desc {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .surplus-card-meta {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
          margin-top: var(--space-2);
        }

        .surplus-card-meta-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--font-size-xs);
          color: var(--text-muted);
        }

        .surplus-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: var(--space-3);
          margin-top: auto;
          border-top: 1px solid var(--border-color);
        }

        .surplus-card-qty {
          font-size: var(--font-size-sm);
          font-weight: 700;
          color: var(--forest-green);
        }

        .surplus-card-donor {
          font-size: var(--font-size-xs);
          color: var(--text-muted);
        }
      `}</style>
    </Link>
  );
};

export default SurplusCard;
