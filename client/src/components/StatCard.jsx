/**
 * StatCard Component
 * 
 * Displays a single statistic with an icon, value, and label.
 * Used on dashboards and the Impact page.
 */

const StatCard = ({ icon, value, label, color = 'var(--forest-green)', bgColor = 'var(--mint-light)' }) => {
  return (
    <div className="stat-card card" id={`stat-${label?.replace(/\s+/g, '-')?.toLowerCase()}`}>
      <div className="stat-card-icon" style={{ background: bgColor, color: color }}>
        {icon}
      </div>
      <div className="stat-card-content">
        <span className="stat-card-value" style={{ color }}>{value}</span>
        <span className="stat-card-label">{label}</span>
      </div>

      <style>{`
        .stat-card {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-6);
        }

        .stat-card-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 52px;
          height: 52px;
          border-radius: var(--border-radius);
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .stat-card-content {
          display: flex;
          flex-direction: column;
        }

        .stat-card-value {
          font-size: var(--font-size-2xl);
          font-weight: 800;
          line-height: 1.2;
        }

        .stat-card-label {
          font-size: var(--font-size-sm);
          color: var(--text-muted);
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default StatCard;
