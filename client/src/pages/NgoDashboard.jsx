/**
 * NGO Dashboard Page
 * 
 * Dashboard for NGO partners showing:
 * - Welcome greeting
 * - Stats: meals served, pending collections, active claims
 * - Nearby surplus alerts
 * - Upcoming collections
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import StatCard from '../components/StatCard';
import SurplusCard from '../components/SurplusCard';
import StatusBadge from '../components/StatusBadge';
import { formatDate } from '../utils/helpers';
import { FiSearch, FiCheckCircle, FiClock, FiHeart, FiAlertCircle } from 'react-icons/fi';

const NgoDashboard = () => {
  const { user } = useAuth();
  const [availableSurplus, setAvailableSurplus] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [surplusRes, requestsRes] = await Promise.all([
        API.get('/surplus?limit=6'),
        API.get('/requests/my'),
      ]);
      setAvailableSurplus(surplusRes.data.items || []);
      setMyRequests(requestsRes.data);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const completedClaims = myRequests.filter(r => r.status === 'completed').length;
  const pendingClaims = myRequests.filter(r => r.status === 'pending').length;
  const approvedClaims = myRequests.filter(r => r.status === 'approved').length;

  return (
    <div className="dashboard page-wrapper" id="ngo-dashboard">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header animate-fade-in">
          <div>
            <h1 className="dashboard-greeting">
              Welcome back, {user?.organization || user?.name?.split(' ')[0]} 🤝
            </h1>
            <p className="text-muted">Here's what's happening in your community today</p>
          </div>
          <Link to="/browse" className="btn btn-accent btn-lg" id="browse-surplus-btn">
            <FiSearch /> Browse Surplus
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-4 stagger-children" style={{ margin: 'var(--space-8) 0' }}>
          <StatCard icon={<FiHeart />} value={completedClaims * 50} label="Meals Served" color="var(--status-success)" bgColor="#F0FFF4" />
          <StatCard icon={<FiClock />} value={pendingClaims} label="Pending Claims" color="var(--status-pending)" bgColor="#FFF5EB" />
          <StatCard icon={<FiCheckCircle />} value={approvedClaims} label="Approved" color="var(--status-info)" bgColor="#EBF8FF" />
          <StatCard icon={<FiAlertCircle />} value={availableSurplus.length} label="Available Nearby" color="var(--vibrant-green-dark)" bgColor="var(--mint)" />
        </div>

        {/* Upcoming Collections (Approved requests) */}
        {myRequests.filter(r => r.status === 'approved').length > 0 && (
          <div className="dashboard-section animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3>📦 Upcoming Collections</h3>
            <div className="table-wrapper" style={{ marginTop: 'var(--space-4)' }}>
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Quantity</th>
                    <th>Donor</th>
                    <th>Pickup Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {myRequests.filter(r => r.status === 'approved').map((req) => (
                    <tr key={req._id}>
                      <td style={{ fontWeight: 600 }}>{req.surplus?.title || 'N/A'}</td>
                      <td>{req.surplus?.quantity || '-'}</td>
                      <td>{req.surplus?.donor?.name || 'N/A'}</td>
                      <td>{req.pickupTime ? formatDate(req.pickupTime) : 'To be arranged'}</td>
                      <td><StatusBadge status={req.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Available Surplus Nearby */}
        <div className="dashboard-section animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-6)' }}>
            <h3>🔔 Available Surplus Nearby</h3>
            <Link to="/browse" className="btn btn-sm btn-outline">View All</Link>
          </div>
          {loading ? (
            <div className="grid grid-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="skeleton" style={{ height: 280, borderRadius: 'var(--border-radius)' }} />
              ))}
            </div>
          ) : availableSurplus.length > 0 ? (
            <div className="grid grid-3">
              {availableSurplus.slice(0, 6).map((item) => (
                <SurplusCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <FiSearch size={48} />
              <h4>No surplus available right now</h4>
              <p className="text-muted">Check back later for new listings from donors in your area.</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .dashboard {
          padding-bottom: var(--space-16);
        }
        .dashboard-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-4);
          flex-wrap: wrap;
        }
        .dashboard-greeting {
          font-size: var(--font-size-3xl);
          margin-bottom: var(--space-1);
        }
        .dashboard-section {
          margin-bottom: var(--space-10);
        }
        .dashboard-section h3 {
          margin-bottom: var(--space-4);
        }
        @media (max-width: 640px) {
          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
};

export default NgoDashboard;
