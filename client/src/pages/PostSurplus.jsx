/**
 * Post Surplus Page
 * 
 * Form for donors to create a new surplus food listing.
 * Includes: title, description, category, quantity, images,
 * storage requirements, expiry, pickup window, and location.
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import toast from 'react-hot-toast';
import { FiUpload, FiX, FiCheck } from 'react-icons/fi';

const PostSurplus = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    quantity: '',
    storageRequirements: 'None',
    expiryDate: '',
    pickupWindowStart: '',
    pickupWindowEnd: '',
    address: '',
  });

  const categories = ['Vegetables', 'Bakery', 'Cooked Meals', 'Dairy', 'Fruits', 'Packaged'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle image file selection with preview
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + imageFiles.length > 5) {
      toast.error('Maximum 5 images allowed');
      return;
    }

    setImageFiles((prev) => [...prev, ...files]);

    // Generate preview URLs
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.category || !formData.quantity || !formData.expiryDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      // Use FormData for multipart upload (images)
      const submitData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        submitData.append(key, value);
      });
      imageFiles.forEach((file) => {
        submitData.append('images', file);
      });

      await API.post('/surplus', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success('Surplus posted successfully!');
      navigate('/donor/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to post surplus');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-surplus-page page-wrapper" id="post-surplus-page">
      <div className="container" style={{ maxWidth: 800 }}>
        <div className="animate-fade-in">
          <h1>Post Surplus</h1>
          <p className="text-muted" style={{ marginBottom: 'var(--space-8)' }}>
            Share your surplus food with NGOs in your community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="post-form card" id="post-surplus-form">
          <div className="card-body">
            {/* Title & Description */}
            <div className="form-group">
              <label className="form-label" htmlFor="surplus-title">Item Title *</label>
              <input type="text" id="surplus-title" name="title" className="form-input" placeholder="e.g., Fresh Bread Loaves" value={formData.title} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="surplus-desc">Description</label>
              <textarea id="surplus-desc" name="description" className="form-input" placeholder="Describe the food items, condition, and any relevant details..." value={formData.description} onChange={handleChange} rows={3} />
            </div>

            {/* Category & Quantity */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="surplus-category">Category *</label>
                <select id="surplus-category" name="category" className="form-select" value={formData.category} onChange={handleChange} required>
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="surplus-qty">Quantity *</label>
                <input type="text" id="surplus-qty" name="quantity" className="form-input" placeholder="e.g., 50 kg, 200 meals" value={formData.quantity} onChange={handleChange} required />
              </div>
            </div>

            {/* Image Upload */}
            <div className="form-group">
              <label className="form-label">Photos (max 5)</label>
              <div className="image-upload-area" id="image-upload-area">
                {imagePreviews.map((preview, i) => (
                  <div key={i} className="image-preview">
                    <img src={preview} alt={`Preview ${i + 1}`} />
                    <button type="button" className="image-remove" onClick={() => removeImage(i)}>
                      <FiX />
                    </button>
                  </div>
                ))}
                {imageFiles.length < 5 && (
                  <label className="image-upload-btn" htmlFor="image-input">
                    <FiUpload />
                    <span>Upload</span>
                    <input type="file" id="image-input" accept="image/*" multiple onChange={handleImageChange} style={{ display: 'none' }} />
                  </label>
                )}
              </div>
            </div>

            {/* Storage & Expiry */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="surplus-storage">Storage Requirements</label>
                <select id="surplus-storage" name="storageRequirements" className="form-select" value={formData.storageRequirements} onChange={handleChange}>
                  <option value="None">None</option>
                  <option value="Refrigeration needed">Refrigeration needed</option>
                  <option value="Freezer needed">Freezer needed</option>
                  <option value="Room temperature">Room temperature</option>
                  <option value="Keep dry">Keep dry</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="surplus-expiry">Expiry Date *</label>
                <input type="date" id="surplus-expiry" name="expiryDate" className="form-input" value={formData.expiryDate} onChange={handleChange} required />
              </div>
            </div>

            {/* Pickup Window */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="pickup-start">Pickup Window Start</label>
                <input type="datetime-local" id="pickup-start" name="pickupWindowStart" className="form-input" value={formData.pickupWindowStart} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="pickup-end">Pickup Window End</label>
                <input type="datetime-local" id="pickup-end" name="pickupWindowEnd" className="form-input" value={formData.pickupWindowEnd} onChange={handleChange} />
              </div>
            </div>

            {/* Location */}
            <div className="form-group">
              <label className="form-label" htmlFor="surplus-address">Pickup Address</label>
              <input type="text" id="surplus-address" name="address" className="form-input" placeholder="Full address for pickup" value={formData.address} onChange={handleChange} />
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary btn-lg" id="submit-surplus-btn" style={{ width: '100%', marginTop: 'var(--space-4)' }} disabled={loading}>
              {loading ? 'Publishing...' : <><FiCheck /> Publish Surplus Listing</>}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .post-surplus-page {
          padding-bottom: var(--space-16);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4);
        }

        .image-upload-area {
          display: flex;
          gap: var(--space-3);
          flex-wrap: wrap;
        }

        .image-preview {
          position: relative;
          width: 100px;
          height: 100px;
          border-radius: var(--border-radius-sm);
          overflow: hidden;
          border: 2px solid var(--border-color);
        }

        .image-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .image-remove {
          position: absolute;
          top: 4px;
          right: 4px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--status-danger);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          cursor: pointer;
        }

        .image-upload-btn {
          width: 100px;
          height: 100px;
          border: 2px dashed var(--border-color);
          border-radius: var(--border-radius-sm);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--space-1);
          cursor: pointer;
          color: var(--text-muted);
          font-size: var(--font-size-xs);
          transition: all var(--transition-fast);
        }

        .image-upload-btn:hover {
          border-color: var(--vibrant-green);
          color: var(--forest-green);
          background: var(--mint-light);
        }

        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default PostSurplus;
