/**
 * Activity / History Page
 * 
 * Displays all user activity:
 * - Donors see their surplus listings and incoming requests
 * - NGOs see their outgoing claim requests
 * - Tab filters: All, Pending, Completed
 */

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import StatusBadge from '../components/StatusBadge';
import { formatDate, timeAgo } from '../utils/helpers';
import { FiFilter, FiInbox } from 'react-icons/fi';

const Activity = () => {
  const { isDonor } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchActivity();
  }, []);

  const fetchActivity = async () => {
    try {
      const { data } = await API.get('/requests/my');
      setRequests(data);
    } catch (error) {
      console.error('Failed to fetch activity:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter requests based on active tab
  const filteredRequests = requests.filter((req) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'pending') return req.status === 'pending';
    if (activeTab === 'completed') return req.status === 'completed';
    return true;
  });

  const tabs = [
    { key: 'all', label: 'All', count: requests.length },
    { key: 'pending', label: 'Pending', count: requests.filter(r => r.status === 'pending').length },
    { key: 'completed', label: 'Completed', count: requests.filter(r => r.status === 'completed').length },
  ];

  // Handle donor actions on requests
  const handleAction = async (requestId, status) => {
    try {
      await API.put(`/requests/${requestId}`, { status });
      fetchActivity();
    } catch (error) {
      console.error('Failed to update:', error);
    }
  };

  return (
    <div className="activity-page page-wrapper" id="activity-page">
      <div className="container">
        <div className="animate-fade-in">
          <h1>My Activity</h1>
          <p className="text-muted" style={{ marginBottom: 'var(--space-8)' }}>
            Track your {isDonor ? 'donations and incoming requests' : 'surplus claims and collections'}
          </p>
        </div>

        {/* Tabs */}
        <div className="tabs" id="activity-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
              <span className="tab-count">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Activity Table */}
        {loading ? (
          <div>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton" style={{ height: 60, marginBottom: 'var(--space-3)', borderRadius: 'var(--border-radius-sm)' }} />
            ))}
          </div>
        ) : filteredRequests.length > 0 ? (
          <div className="table-wrapper animate-fade-in">
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>{isDonor ? 'Requested By' : 'Donor'}</th>
                  <th>Quantity</th>
                  <th>Date</th>
                  <th>Status</th>
                  {isDonor && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredRequests.map((req) => (
                  <tr key={req._id}>
                    <td style={{ fontWeight: 600 }}>
                      {req.surplus?.title || 'Deleted Item'}
                    </td>
                    <td>
                      {isDonor
                        ? (req.ngo?.organization || req.ngo?.name || 'N/A')
                        : (req.surplus?.donor?.name || 'N/A')
                      }
                    </td>
                    <td>{req.surplus?.quantity || '-'}</td>
                    <td>
                      <span title={formatDate(req.createdAt)}>{timeAgo(req.createdAt)}</span>
                    </td>
                    <td><StatusBadge status={req.status} /></td>
                    {isDonor && (
                      <td>
                        {req.status === 'pending' && (
                          <div className="flex gap-2">
                            <button className="btn btn-sm btn-primary" onClick={() => handleAction(req._id, 'approved')}>
                              Approve
                            </button>
                            <button className="btn btn-sm btn-outline" onClick={() => handleAction(req._id, 'rejected')}
                              style={{ borderColor: 'var(--status-danger)', color: 'var(--status-danger)' }}>
                              Reject
                            </button>
                          </div>
                        )}
                        {req.status === 'approved' && (
                          <button className="btn btn-sm btn-accent" onClick={() => handleAction(req._id, 'completed')}>
                            Mark Completed
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <FiInbox size={48} />
            <h4>No activity yet</h4>
            <p className="text-muted">
              {isDonor
                ? 'Post a surplus listing and start receiving requests from NGOs.'
                : 'Browse available surplus and make your first claim.'}
            </p>
          </div>
        )}
      </div>

      <style>{`
        .activity-page {
          padding-bottom: var(--space-16);
        }

        .tab-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 22px;
          height: 22px;
          padding: 0 6px;
          border-radius: var(--border-radius-full);
          background: var(--border-color);
          font-size: var(--font-size-xs);
          font-weight: 700;
          margin-left: var(--space-2);
        }

        .tab.active .tab-count {
          background: var(--mint);
          color: var(--forest-green);
        }
      `}</style>
    </div>
  );
};

export default Activity;
