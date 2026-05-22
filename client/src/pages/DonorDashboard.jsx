/**
 * Donor Dashboard Page
 * 
 * Personalized dashboard for food donors showing:
 * - Welcome greeting with organization name
 * - Daily impact score & stats
 * - Active surplus listings
 * - Recent donations / activity
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import StatCard from '../components/StatCard';
import SurplusCard from '../components/SurplusCard';
import StatusBadge from '../components/StatusBadge';
import { formatDate } from '../utils/helpers';
import { FiPlus, FiPackage, FiCheckCircle, FiClock, FiTrendingUp } from 'react-icons/fi';

const DonorDashboard = () => {
  const { user } = useAuth();
  const [surplusList, setSurplusList] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [surplusRes, requestsRes] = await Promise.all([
        API.get('/surplus/my'),
        API.get('/requests/my'),
      ]);
      setSurplusList(surplusRes.data);
      setRequests(requestsRes.data);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate stats from fetched data
  const activeSurplus = surplusList.filter(s => s.status === 'available').length;
  const claimedSurplus = surplusList.filter(s => s.status === 'claimed').length;
  const completedDonations = surplusList.filter(s => s.status === 'picked_up').length;
  const pendingRequests = requests.filter(r => r.status === 'pending').length;

  return (
    <div className="dashboard page-wrapper" id="donor-dashboard">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header animate-fade-in">
          <div>
            <h1 className="dashboard-greeting">
              Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className="text-muted">{user?.organization || 'Your Donor Dashboard'}</p>
          </div>
          <Link to="/post-surplus" className="btn btn-accent btn-lg" id="post-surplus-btn">
            <FiPlus /> Post New Surplus
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-4 stagger-children" style={{ margin: 'var(--space-8) 0' }}>
          <StatCard icon={<FiPackage />} value={activeSurplus} label="Active Listings" color="var(--vibrant-green-dark)" bgColor="var(--mint)" />
          <StatCard icon={<FiClock />} value={pendingRequests} label="Pending Requests" color="var(--status-pending)" bgColor="#FFF5EB" />
          <StatCard icon={<FiCheckCircle />} value={completedDonations} label="Completed" color="var(--status-success)" bgColor="#F0FFF4" />
          <StatCard icon={<FiTrendingUp />} value={surplusList.length} label="Total Listings" />
        </div>

        {/* Pending Requests */}
        {requests.filter(r => r.status === 'pending').length > 0 && (
          <div className="dashboard-section animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h3>Incoming Requests</h3>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Requested By</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.filter(r => r.status === 'pending').slice(0, 5).map((req) => (
                    <tr key={req._id}>
                      <td>{req.surplus?.title || 'N/A'}</td>
                      <td>{req.ngo?.organization || req.ngo?.name || 'N/A'}</td>
                      <td>{formatDate(req.createdAt)}</td>
                      <td><StatusBadge status={req.status} /></td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => handleRequestAction(req._id, 'approved')}
                          >
                            Approve
                          </button>
                          <button
                            className="btn btn-sm btn-outline"
                            onClick={() => handleRequestAction(req._id, 'rejected')}
                            style={{ borderColor: 'var(--status-danger)', color: 'var(--status-danger)' }}
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Active Surplus Listings */}
        <div className="dashboard-section animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-6)' }}>
            <h3>Your Active Surplus</h3>
            <Link to="/activity" className="btn btn-sm btn-outline">View All Activity</Link>
          </div>
          {loading ? (
            <div className="grid grid-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="skeleton" style={{ height: 280, borderRadius: 'var(--border-radius)' }} />
              ))}
            </div>
          ) : surplusList.filter(s => s.status === 'available').length > 0 ? (
            <div className="grid grid-3">
              {surplusList.filter(s => s.status === 'available').slice(0, 6).map((item) => (
                <SurplusCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <FiPackage size={48} />
              <h4>No active listings yet</h4>
              <p className="text-muted">Post your first surplus item to get started!</p>
              <Link to="/post-surplus" className="btn btn-accent" style={{ marginTop: 'var(--space-4)' }}>
                <FiPlus /> Post Surplus
              </Link>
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

  // Handler for approving/rejecting requests
  async function handleRequestAction(requestId, status) {
    try {
      await API.put(`/requests/${requestId}`, { status });
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error('Failed to update request:', error);
    }
  }
};

export default DonorDashboard;
