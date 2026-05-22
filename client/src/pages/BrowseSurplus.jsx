/**
 * Browse Surplus Page
 * 
 * Grid marketplace for browsing available surplus food.
 * Features: search bar, category filters, responsive grid of cards.
 */

import { useState, useEffect } from 'react';
import API from '../api/axios';
import SurplusCard from '../components/SurplusCard';
import { FiSearch, FiFilter } from 'react-icons/fi';
import { getCategoryEmoji } from '../utils/helpers';

const BrowseSurplus = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const categories = ['Vegetables', 'Bakery', 'Cooked Meals', 'Dairy', 'Fruits', 'Packaged'];

  useEffect(() => {
    fetchSurplus();
  }, [category, page]);

  const fetchSurplus = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category) params.append('category', category);
      if (search) params.append('search', search);
      params.append('page', page);
      params.append('limit', 12);

      const { data } = await API.get(`/surplus?${params.toString()}`);
      setItems(data.items || []);
      setTotalPages(data.pages || 1);
    } catch (error) {
      console.error('Failed to fetch surplus:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle search on Enter key
  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      setPage(1);
      fetchSurplus();
    }
  };

  return (
    <div className="browse-page page-wrapper" id="browse-surplus-page">
      <div className="container">
        {/* Header */}
        <div className="browse-header animate-fade-in">
          <h1>Available Surplus</h1>
          <p className="text-muted">Browse and claim surplus food from donors in your community</p>
        </div>

        {/* Search & Filters */}
        <div className="browse-filters animate-fade-in" style={{ animationDelay: '0.15s' }}>
          <div className="search-bar" id="search-bar">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by item name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              className="search-input"
              id="search-input"
            />
            <button className="btn btn-primary btn-sm" onClick={() => { setPage(1); fetchSurplus(); }} id="search-btn">
              Search
            </button>
          </div>

          {/* Category Chips */}
          <div className="category-chips" id="category-filters">
            <button
              className={`chip ${category === '' ? 'active' : ''}`}
              onClick={() => { setCategory(''); setPage(1); }}
            >
              <FiFilter /> All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`chip ${category === cat ? 'active' : ''}`}
                onClick={() => { setCategory(cat); setPage(1); }}
              >
                {getCategoryEmoji(cat)} {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-3" style={{ marginTop: 'var(--space-8)' }}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeleton" style={{ height: 300, borderRadius: 'var(--border-radius)' }} />
            ))}
          </div>
        ) : items.length > 0 ? (
          <>
            <div className="grid grid-3 stagger-children" style={{ marginTop: 'var(--space-8)' }}>
              {items.map((item) => (
                <SurplusCard key={item._id} item={item} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination" id="pagination">
                <button className="btn btn-sm btn-outline" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
                  Previous
                </button>
                <span className="pagination-info">Page {page} of {totalPages}</span>
                <button className="btn btn-sm btn-outline" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state" style={{ marginTop: 'var(--space-12)' }}>
            <FiSearch size={48} />
            <h4>No surplus items found</h4>
            <p className="text-muted">
              {search || category
                ? 'Try adjusting your filters or search terms.'
                : 'No items are currently available. Check back later!'}
            </p>
          </div>
        )}
      </div>

      <style>{`
        .browse-page {
          padding-bottom: var(--space-16);
        }

        .browse-header {
          margin-bottom: var(--space-8);
        }

        .browse-header h1 {
          margin-bottom: var(--space-2);
        }

        .browse-filters {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .search-bar {
          display: flex;
          align-items: center;
          background: var(--white);
          border: 2px solid var(--border-color);
          border-radius: var(--border-radius);
          padding: var(--space-2) var(--space-4);
          transition: border-color var(--transition-fast);
        }

        .search-bar:focus-within {
          border-color: var(--vibrant-green);
          box-shadow: 0 0 0 3px rgba(112, 224, 0, 0.15);
        }

        .search-icon {
          color: var(--text-muted);
          font-size: 1.2rem;
          flex-shrink: 0;
        }

        .search-input {
          flex: 1;
          padding: var(--space-2) var(--space-3);
          background: transparent;
          font-size: var(--font-size-base);
        }

        .category-chips {
          display: flex;
          gap: var(--space-2);
          flex-wrap: wrap;
        }

        .chip {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          border: 2px solid var(--border-color);
          border-radius: var(--border-radius-full);
          background: var(--white);
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .chip:hover {
          border-color: var(--forest-green-light);
          color: var(--forest-green);
        }

        .chip.active {
          background: var(--forest-green);
          border-color: var(--forest-green);
          color: var(--white);
        }

        .pagination {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-4);
          margin-top: var(--space-10);
        }

        .pagination-info {
          font-size: var(--font-size-sm);
          color: var(--text-muted);
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default BrowseSurplus;
