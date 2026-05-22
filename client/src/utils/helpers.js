/**
 * Utility Helpers
 * 
 * Shared formatting and helper functions used across components.
 */

/**
 * Format a date to a human-readable string.
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date string, e.g., "Mar 15, 2024"
 */
export const formatDate = (date) => {
  if (!date) return 'N/A';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Format a date to show relative time ("2 hours ago", "3 days ago").
 * @param {string|Date} date - Date to format
 * @returns {string} Relative time string
 */
export const timeAgo = (date) => {
  if (!date) return '';
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);

  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
    }
  }

  return 'Just now';
};

/**
 * Truncate text to a maximum length with ellipsis.
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum character count
 * @returns {string} Truncated text
 */
export const truncate = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};

/**
 * Get category emoji for surplus food categories.
 * @param {string} category - Food category
 * @returns {string} Emoji representing the category
 */
export const getCategoryEmoji = (category) => {
  const emojis = {
    'Vegetables': '🥬',
    'Bakery': '🍞',
    'Cooked Meals': '🍲',
    'Dairy': '🧀',
    'Fruits': '🍎',
    'Packaged': '📦',
  };
  return emojis[category] || '🍽️';
};

/**
 * Get status display info (label and CSS class).
 * @param {string} status - Status string
 * @returns {{ label: string, className: string }}
 */
export const getStatusInfo = (status) => {
  const statusMap = {
    available: { label: 'Available', className: 'badge-success' },
    claimed: { label: 'Claimed', className: 'badge-info' },
    picked_up: { label: 'Picked Up', className: 'badge-success' },
    expired: { label: 'Expired', className: 'badge-danger' },
    pending: { label: 'Pending', className: 'badge-pending' },
    approved: { label: 'Approved', className: 'badge-info' },
    completed: { label: 'Completed', className: 'badge-success' },
    rejected: { label: 'Rejected', className: 'badge-danger' },
  };
  return statusMap[status] || { label: status, className: 'badge-info' };
};
