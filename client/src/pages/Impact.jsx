/**
 * Impact Page
 * 
 * Data visualization page showing platform-wide impact:
 * - Total meals saved, CO2 reduced, partners
 * - Monthly trend charts (Chart.js)
 * - Community reach metrics
 */

import { useState, useEffect } from 'react';
import API from '../api/axios';
import StatCard from '../components/StatCard';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { FiHeart, FiUsers, FiTrendingDown, FiAward, FiPackage, FiGlobe } from 'react-icons/fi';

// Register Chart.js components
ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement, PointElement,
  Title, Tooltip, Legend, Filler
);

const Impact = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchImpact();
  }, []);

  const fetchImpact = async () => {
    try {
      const { data } = await API.get('/impact');
      setStats(data);
    } catch (error) {
      console.error('Failed to fetch impact:', error);
      // Use demo data if API fails (e.g., not logged in)
      setStats({
        estimatedMeals: 1200000,
        estimatedCO2: 850,
        totalPartners: 450,
        totalDonors: 280,
        totalNGOs: 170,
        completedDonations: 24000,
        totalListings: 32000,
        monthlyTrend: [
          { _id: { year: 2024, month: 7 }, count: 120 },
          { _id: { year: 2024, month: 8 }, count: 185 },
          { _id: { year: 2024, month: 9 }, count: 240 },
          { _id: { year: 2024, month: 10 }, count: 310 },
          { _id: { year: 2024, month: 11 }, count: 380 },
          { _id: { year: 2024, month: 12 }, count: 420 },
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Chart data for monthly donations trend
  const barChartData = {
    labels: stats?.monthlyTrend?.map((m) => months[(m._id?.month || 1) - 1]) || [],
    datasets: [
      {
        label: 'Completed Donations',
        data: stats?.monthlyTrend?.map((m) => m.count) || [],
        backgroundColor: 'rgba(112, 224, 0, 0.6)',
        borderColor: '#70E000',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  // Line chart for cumulative impact
  const lineChartData = {
    labels: stats?.monthlyTrend?.map((m) => months[(m._id?.month || 1) - 1]) || [],
    datasets: [
      {
        label: 'Meals Saved (cumulative)',
        data: stats?.monthlyTrend?.reduce((acc, m, i) => {
          const prev = i > 0 ? acc[i - 1] : 0;
          acc.push(prev + m.count * 50);
          return acc;
        }, []) || [],
        borderColor: '#1B4332',
        backgroundColor: 'rgba(27, 67, 50, 0.08)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#1B4332',
        pointRadius: 5,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: { family: 'Inter', size: 12, weight: '500' },
          color: '#5A5F72',
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: 'Inter', size: 12 }, color: '#8E92A4' },
      },
      y: {
        grid: { color: '#F0F0F0' },
        ticks: { font: { family: 'Inter', size: 12 }, color: '#8E92A4' },
      },
    },
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="container" style={{ padding: 'var(--space-8)' }}>
          <div className="skeleton" style={{ height: 400, borderRadius: 'var(--border-radius)' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="impact-page page-wrapper" id="impact-page">
      <div className="container">
        {/* Header */}
        <div className="impact-header animate-fade-in text-center">
          <span className="hero-badge" style={{ display: 'inline-flex', margin: '0 auto var(--space-4)' }}>
            <FiGlobe /> Global Impact Dashboard
          </span>
          <h1>Our Collective Impact</h1>
          <p className="text-muted" style={{ maxWidth: 600, margin: '0 auto' }}>
            Every meal saved is a step towards a more sustainable and equitable world.
            Here's the difference we're making together.
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-3 stagger-children" style={{ margin: 'var(--space-12) 0' }}>
          <StatCard icon={<FiHeart />} value={`${(stats.estimatedMeals / 1000000).toFixed(1)}M+`} label="Meals Saved" color="var(--status-success)" bgColor="#F0FFF4" />
          <StatCard icon={<FiTrendingDown />} value={`${stats.estimatedCO2}t`} label="CO₂ Reduced" color="var(--forest-green)" bgColor="var(--mint)" />
          <StatCard icon={<FiUsers />} value={`${stats.totalPartners}+`} label="Active Partners" color="var(--status-info)" bgColor="#EBF8FF" />
        </div>

        {/* Charts */}
        <div className="grid grid-2" style={{ marginBottom: 'var(--space-12)' }}>
          <div className="card animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="card-header">
              <h4>Monthly Donations</h4>
            </div>
            <div className="card-body" style={{ height: 300 }}>
              <Bar data={barChartData} options={chartOptions} />
            </div>
          </div>

          <div className="card animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="card-header">
              <h4>Cumulative Meals Saved</h4>
            </div>
            <div className="card-body" style={{ height: 300 }}>
              <Line data={lineChartData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="card animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="card-header">
            <h4>Detailed Breakdown</h4>
          </div>
          <div className="card-body">
            <div className="grid grid-4">
              <div className="impact-detail-stat">
                <FiPackage className="impact-detail-icon" />
                <span className="impact-detail-value">{stats.totalListings?.toLocaleString() || 0}</span>
                <span className="impact-detail-label">Total Listings</span>
              </div>
              <div className="impact-detail-stat">
                <FiAward className="impact-detail-icon" />
                <span className="impact-detail-value">{stats.completedDonations?.toLocaleString() || 0}</span>
                <span className="impact-detail-label">Completed Donations</span>
              </div>
              <div className="impact-detail-stat">
                <FiHeart className="impact-detail-icon" />
                <span className="impact-detail-value">{stats.totalDonors || 0}</span>
                <span className="impact-detail-label">Food Donors</span>
              </div>
              <div className="impact-detail-stat">
                <FiUsers className="impact-detail-icon" />
                <span className="impact-detail-value">{stats.totalNGOs || 0}</span>
                <span className="impact-detail-label">NGO Partners</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .impact-page {
          padding-bottom: var(--space-16);
        }

        .impact-header {
          margin-bottom: var(--space-4);
        }

        .impact-header h1 {
          margin-bottom: var(--space-3);
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: var(--mint);
          color: var(--forest-green);
          border-radius: var(--border-radius-full);
          font-size: var(--font-size-sm);
          font-weight: 600;
        }

        .impact-detail-stat {
          text-align: center;
          padding: var(--space-6);
        }

        .impact-detail-icon {
          font-size: 1.6rem;
          color: var(--vibrant-green-dark);
          margin-bottom: var(--space-3);
        }

        .impact-detail-value {
          display: block;
          font-size: var(--font-size-2xl);
          font-weight: 800;
          color: var(--forest-green);
          margin-bottom: var(--space-1);
        }

        .impact-detail-label {
          display: block;
          font-size: var(--font-size-sm);
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

export default Impact;
