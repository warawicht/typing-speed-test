import React from 'react';
import { TestResult } from '../types';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { History, TrendingUp, Target, Clock, Calendar } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface TestHistoryProps {
  results: TestResult[];
  onClose: () => void;
}

const TestHistory: React.FC<TestHistoryProps> = ({ results, onClose }) => {
  const chartData = {
    labels: results.slice(-20).map((_, index) => `Test ${index + 1}`),
    datasets: [
      {
        label: 'WPM',
        data: results.slice(-20).map(result => result.wpm),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.2
      },
      {
        label: 'Accuracy',
        data: results.slice(-20).map(result => result.accuracy),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.2
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Performance Trend (Last 20 Tests)'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100
      }
    }
  };

  const calculateStats = () => {
    if (results.length === 0) return { avgWPM: 0, avgAccuracy: 0, bestWPM: 0, totalTests: 0 };

    const avgWPM = Math.round(results.reduce((sum, r) => sum + r.wpm, 0) / results.length);
    const avgAccuracy = Math.round(results.reduce((sum, r) => sum + r.accuracy, 0) / results.length);
    const bestWPM = Math.max(...results.map(r => r.wpm));

    return { avgWPM, avgAccuracy, bestWPM, totalTests: results.length };
  };

  const stats = calculateStats();

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content fade-in">
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">
            <div className="icon-gradient-bg">
              <History className="w-6 h-6 text-white" />
            </div>
            <h2>Test History</h2>
          </div>
          <button
            onClick={onClose}
            className="modal-close-btn btn-hover"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          {/* Stats Cards */}
          <div className="history-stats-grid">
            <div className="history-stat-card stat-card">
              <div className="history-stat-content">
                <div>
                  <p className="history-stat-label history-stat-blue">Total Tests</p>
                  <p className="history-stat-value history-stat-blue">{stats.totalTests}</p>
                </div>
                <div className="icon-bg">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>

            <div className="history-stat-card stat-card">
              <div className="history-stat-content">
                <div>
                  <p className="history-stat-label history-stat-green">Average WPM</p>
                  <p className="history-stat-value history-stat-green">{stats.avgWPM}</p>
                </div>
                <div className="icon-bg">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>

            <div className="history-stat-card stat-card">
              <div className="history-stat-content">
                <div>
                  <p className="history-stat-label history-stat-purple">Best WPM</p>
                  <p className="history-stat-value history-stat-purple">{stats.bestWPM}</p>
                </div>
                <div className="icon-bg">
                  <Target className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>

            <div className="history-stat-card stat-card">
              <div className="history-stat-content">
                <div>
                  <p className="history-stat-label history-stat-orange">Avg Accuracy</p>
                  <p className="history-stat-value history-stat-orange">{stats.avgAccuracy}%</p>
                </div>
                <div className="icon-bg">
                  <Clock className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Chart */}
          {results.length > 0 && (
            <div className="chart-container">
              <Line data={chartData} options={chartOptions} />
            </div>
          )}

          {/* Results Table */}
          <div className="results-table-container">
            <div className="results-table-header">
              <h3>Recent Results</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="results-table">
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>Difficulty</th>
                    <th>WPM</th>
                    <th>Accuracy</th>
                    <th>Time</th>
                    <th>Characters</th>
                  </tr>
                </thead>
                <tbody>
                  {results.slice(-10).reverse().map((result) => (
                    <tr key={result.id}>
                      <td>
                        {formatDate(result.timestamp)}
                      </td>
                      <td>
                        <span className={`difficulty-badge difficulty-${result.difficulty}`}>
                          {result.difficulty.charAt(0).toUpperCase() + result.difficulty.slice(1)}
                        </span>
                      </td>
                      <td>
                        {result.wpm}
                      </td>
                      <td>
                        {result.accuracy}%
                      </td>
                      <td>
                        {result.timeSeconds}s
                      </td>
                      <td>
                        {result.correctChars}/{result.totalChars}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {results.length === 0 && (
                <div className="no-results">
                  No test results yet. Start practicing to see your history!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestHistory;