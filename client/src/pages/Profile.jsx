/**
 * Profile Page
 * 
 * User account management page.
 * Displays and allows editing of: name, organization, phone,
 * address, and avatar.
 */

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { FiUser, FiPhone, FiBriefcase, FiMapPin, FiSave, FiShield } from 'react-icons/fi';

const Profile = () => {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState({
    name: '',
    organization: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      zip: '',
    },
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await API.get('/users/profile');
      setProfileData({
        name: data.name || '',
        organization: data.organization || '',
        phone: data.phone || '',
        address: {
          street: data.address?.street || '',
          city: data.address?.city || '',
          state: data.address?.state || '',
          zip: data.address?.zip || '',
        },
      });
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('address.')) {
      const field = name.split('.')[1];
      setProfileData((prev) => ({
        ...prev,
        address: { ...prev.address, [field]: value },
      }));
    } else {
      setProfileData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await API.put('/users/profile', profileData);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="container" style={{ maxWidth: 700, padding: 'var(--space-8)' }}>
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton" style={{ height: 60, marginBottom: 'var(--space-4)', borderRadius: 'var(--border-radius-sm)' }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page page-wrapper" id="profile-page">
      <div className="container" style={{ maxWidth: 700 }}>
        <div className="animate-fade-in">
          <h1>Profile Settings</h1>
          <p className="text-muted" style={{ marginBottom: 'var(--space-8)' }}>
            Manage your account details and preferences
          </p>
        </div>

        {/* Profile Header Card */}
        <div className="profile-header card animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="card-body flex items-center gap-6">
            <div className="profile-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div>
              <h3 style={{ marginBottom: 'var(--space-1)' }}>{user?.name}</h3>
              <p className="text-muted text-sm">{user?.email}</p>
              <div className="flex items-center gap-2" style={{ marginTop: 'var(--space-2)' }}>
                <span className={`badge ${user?.role === 'donor' ? 'badge-success' : 'badge-info'}`}>
                  {user?.role === 'donor' ? '🍽️ Food Donor' : '🤝 NGO Partner'}
                </span>
                {user?.verified && (
                  <span className="badge badge-success"><FiShield /> Verified</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSubmit} className="card animate-fade-in" style={{ marginTop: 'var(--space-6)', animationDelay: '0.2s' }} id="profile-form">
          <div className="card-body">
            <h4 style={{ marginBottom: 'var(--space-6)' }}>Personal Information</h4>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-name"><FiUser /> Full Name</label>
              <input type="text" id="profile-name" name="name" className="form-input" value={profileData.name} onChange={handleChange} />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="profile-org"><FiBriefcase /> Organization</label>
                <input type="text" id="profile-org" name="organization" className="form-input" value={profileData.organization} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="profile-phone"><FiPhone /> Phone</label>
                <input type="tel" id="profile-phone" name="phone" className="form-input" value={profileData.phone} onChange={handleChange} />
              </div>
            </div>

            <h4 style={{ marginTop: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>
              <FiMapPin style={{ display: 'inline', marginRight: '8px' }} />
              Address
            </h4>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-street">Street</label>
              <input type="text" id="profile-street" name="address.street" className="form-input" placeholder="Street address" value={profileData.address.street} onChange={handleChange} />
            </div>

            <div className="form-row" style={{ gridTemplateColumns: '2fr 1fr 1fr' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="profile-city">City</label>
                <input type="text" id="profile-city" name="address.city" className="form-input" value={profileData.address.city} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="profile-state">State</label>
                <input type="text" id="profile-state" name="address.state" className="form-input" value={profileData.address.state} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="profile-zip">ZIP</label>
                <input type="text" id="profile-zip" name="address.zip" className="form-input" value={profileData.address.zip} onChange={handleChange} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" id="save-profile-btn" style={{ width: '100%', marginTop: 'var(--space-4)' }} disabled={saving}>
              {saving ? 'Saving...' : <><FiSave /> Save Changes</>}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .profile-page {
          padding-bottom: var(--space-16);
        }

        .profile-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--forest-green), var(--forest-green-light));
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: var(--font-size-2xl);
          flex-shrink: 0;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Profile;
