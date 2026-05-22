/**
 * Request Details Page
 * 
 * Detailed view of a single surplus item.
 * Shows: images, description, donor info, freshness, expiry,
 * map placeholder, and claim button (for NGOs).
 */

import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import StatusBadge from '../components/StatusBadge';
import toast from 'react-hot-toast';
import { formatDate, getCategoryEmoji } from '../utils/helpers';
import { FiMapPin, FiClock, FiBox, FiThermometer, FiArrowLeft, FiSend } from 'react-icons/fi';

const RequestDetails = () => {
  const { id } = useParams();
  const { isNgo, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [claimMessage, setClaimMessage] = useState('');

  useEffect(() => {
    fetchItem();
  }, [id]);

  const fetchItem = async () => {
    try {
      const { data } = await API.get(`/surplus/${id}`);
      setItem(data);
    } catch (error) {
      console.error('Failed to fetch item:', error);
      toast.error('Item not found');
      navigate('/browse');
    } finally {
      setLoading(false);
    }
  };

  const handleClaim = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to claim items');
      navigate('/login');
      return;
    }

    setClaiming(true);
    try {
      await API.post('/requests', {
        surplusId: id,
        message: claimMessage,
      });
      toast.success('Request sent successfully! The donor will review your claim.');
      fetchItem(); // Refresh to update status
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send claim request');
    } finally {
      setClaiming(false);
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="container" style={{ maxWidth: 900, padding: 'var(--space-8)' }}>
          <div className="skeleton" style={{ height: 400, borderRadius: 'var(--border-radius)' }} />
        </div>
      </div>
    );
  }

  if (!item) return null;

  return (
    <div className="detail-page page-wrapper" id="request-details-page">
      <div className="container" style={{ maxWidth: 900 }}>
        {/* Back button */}
        <Link to="/browse" className="back-link animate-fade-in" id="back-to-browse">
          <FiArrowLeft /> Back to Browse
        </Link>

        <div className="detail-layout animate-fade-in" style={{ animationDelay: '0.1s' }}>
          {/* Left: Image + Details */}
          <div className="detail-main">
            {/* Image Gallery */}
            <div className="detail-image">
              {item.images && item.images.length > 0 ? (
                <img src={item.images[0]} alt={item.title} />
              ) : (
                <div className="detail-image-placeholder">
                  <span>{getCategoryEmoji(item.category)}</span>
                </div>
              )}
            </div>

            {/* Item Info */}
            <div className="detail-info card">
              <div className="card-body">
                <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)' }}>
                  <span className="detail-category">{getCategoryEmoji(item.category)} {item.category}</span>
                  <StatusBadge status={item.status} />
                </div>

                <h1 className="detail-title">{item.title}</h1>

                {item.description && (
                  <p className="detail-desc">{item.description}</p>
                )}

                {/* Meta Grid */}
                <div className="detail-meta-grid">
                  <div className="detail-meta-item">
                    <FiBox className="detail-meta-icon" />
                    <div>
                      <span className="detail-meta-label">Quantity</span>
                      <span className="detail-meta-value">{item.quantity}</span>
                    </div>
                  </div>
                  <div className="detail-meta-item">
                    <FiClock className="detail-meta-icon" />
                    <div>
                      <span className="detail-meta-label">Expiry Date</span>
                      <span className="detail-meta-value">{formatDate(item.expiryDate)}</span>
                    </div>
                  </div>
                  <div className="detail-meta-item">
                    <FiThermometer className="detail-meta-icon" />
                    <div>
                      <span className="detail-meta-label">Storage</span>
                      <span className="detail-meta-value">{item.storageRequirements || 'None'}</span>
                    </div>
                  </div>
                  <div className="detail-meta-item">
                    <FiMapPin className="detail-meta-icon" />
                    <div>
                      <span className="detail-meta-label">Location</span>
                      <span className="detail-meta-value">{item.location?.address || 'Not specified'}</span>
                    </div>
                  </div>
                </div>

                {/* Pickup Window */}
                {item.pickupWindow?.start && (
                  <div className="detail-pickup">
                    <h4>Pickup Window</h4>
                    <p>{formatDate(item.pickupWindow.start)} — {formatDate(item.pickupWindow.end)}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Donor Info + Map + Claim */}
          <div className="detail-sidebar">
            {/* Donor Card */}
            <div className="card">
              <div className="card-body">
                <h4 style={{ marginBottom: 'var(--space-4)' }}>Donor Information</h4>
                <div className="donor-info">
                  <div className="donor-avatar">
                    {item.donor?.name?.charAt(0)?.toUpperCase() || 'D'}
                  </div>
                  <div>
                    <span className="donor-name">{item.donor?.organization || item.donor?.name}</span>
                    <span className="donor-contact">{item.donor?.phone || 'Phone not provided'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="card">
              <div className="map-placeholder" id="map-placeholder">
                <FiMapPin size={32} />
                <p>Map View</p>
                <span className="text-muted text-sm">{item.location?.address || 'Location not specified'}</span>
              </div>
            </div>

            {/* Claim Section (NGO only) */}
            {isNgo && item.status === 'available' && (
              <div className="card">
                <div className="card-body">
                  <h4 style={{ marginBottom: 'var(--space-4)' }}>Claim This Item</h4>
                  <textarea
                    className="form-input"
                    placeholder="Add a message for the donor (optional)"
                    value={claimMessage}
                    onChange={(e) => setClaimMessage(e.target.value)}
                    rows={3}
                    style={{ marginBottom: 'var(--space-4)' }}
                  />
                  <button
                    className="btn btn-accent btn-lg"
                    style={{ width: '100%' }}
                    onClick={handleClaim}
                    disabled={claiming}
                    id="claim-item-btn"
                  >
                    {claiming ? 'Sending...' : <><FiSend /> Request Pickup</>}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .detail-page { padding-bottom: var(--space-16); }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          color: var(--text-secondary);
          font-size: var(--font-size-sm);
          font-weight: 500;
          margin-bottom: var(--space-6);
          transition: color var(--transition-fast);
        }
        .back-link:hover { color: var(--forest-green); }

        .detail-layout {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: var(--space-6);
          align-items: start;
        }

        .detail-main {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .detail-image {
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          height: 320px;
          background: var(--mint-light);
        }
        .detail-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .detail-image-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          font-size: 5rem;
          background: linear-gradient(135deg, var(--mint), var(--mint-light));
        }

        .detail-category {
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--forest-green-light);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .detail-title {
          font-size: var(--font-size-2xl);
          margin-bottom: var(--space-3);
        }

        .detail-desc {
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: var(--space-6);
        }

        .detail-meta-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
        }
        .detail-meta-item {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
        }
        .detail-meta-icon {
          color: var(--vibrant-green-dark);
          font-size: 1.2rem;
          margin-top: 2px;
          flex-shrink: 0;
        }
        .detail-meta-label {
          display: block; font-size: var(--font-size-xs); color: var(--text-muted); font-weight: 500;
        }
        .detail-meta-value {
          display: block; font-size: var(--font-size-sm); font-weight: 600; color: var(--text-primary);
        }

        .detail-pickup {
          margin-top: var(--space-6);
          padding: var(--space-4);
          background: var(--mint-light);
          border-radius: var(--border-radius-sm);
        }
        .detail-pickup h4 { margin-bottom: var(--space-2); font-size: var(--font-size-sm); }
        .detail-pickup p { font-size: var(--font-size-sm); color: var(--text-secondary); }

        .detail-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .donor-info { display: flex; align-items: center; gap: var(--space-3); }
        .donor-avatar {
          width: 48px; height: 48px; border-radius: 50%;
          background: var(--mint); color: var(--forest-green);
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: var(--font-size-lg);
        }
        .donor-name { display: block; font-weight: 600; font-size: var(--font-size-base); }
        .donor-contact { display: block; font-size: var(--font-size-sm); color: var(--text-muted); }

        .map-placeholder {
          height: 200px;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: var(--space-2);
          background: linear-gradient(135deg, var(--mint-light), #E8F5E9);
          color: var(--forest-green-light);
          border-radius: var(--border-radius);
          text-align: center;
          padding: var(--space-4);
        }
        .map-placeholder p { font-weight: 600; color: var(--forest-green); }

        @media (max-width: 768px) {
          .detail-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default RequestDetails;
