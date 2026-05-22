/**
 * StatusBadge Component
 * 
 * Color-coded badge for displaying item/request statuses.
 */

import { getStatusInfo } from '../utils/helpers';

const StatusBadge = ({ status }) => {
  const { label, className } = getStatusInfo(status);
  return <span className={`badge ${className}`}>{label}</span>;
};

export default StatusBadge;
