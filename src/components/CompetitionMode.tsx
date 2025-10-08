import React, { useState } from 'react';
import { LeaderboardEntry, CompetitionSettings } from '../types';
import { Trophy, Users, Clock, Medal, Star, Crown } from 'lucide-react';

interface CompetitionModeProps {
  onClose: () => void;
}

const CompetitionMode: React.FC<CompetitionModeProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'create' | 'join'>('leaderboard');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('medium');
  const [competitionName, setCompetitionName] = useState('');
  const [duration, setDuration] = useState(60);

  // Mock leaderboard data
  const leaderboardData: LeaderboardEntry[] = [
    {
      rank: 1,
      username: 'SpeedDemon',
      wpm: 125,
      accuracy: 98,
      timestamp: new Date('2024-01-15T10:30:00'),
      difficulty: 'expert' as any
    },
    {
      rank: 2,
      username: 'TypingNinja',
      wpm: 118,
      accuracy: 96,
      timestamp: new Date('2024-01-15T11:45:00'),
      difficulty: 'expert' as any
    },
    {
      rank: 3,
      username: 'KeyboardWarrior',
      wpm: 112,
      accuracy: 99,
      timestamp: new Date('2024-01-15T14:20:00'),
      difficulty: 'hard' as any
    },
    {
      rank: 4,
      username: 'FastFingers',
      wpm: 105,
      accuracy: 94,
      timestamp: new Date('2024-01-15T16:10:00'),
      difficulty: 'hard' as any
    },
    {
      rank: 5,
      username: 'CodeMaster',
      wpm: 98,
      accuracy: 97,
      timestamp: new Date('2024-01-15T09:15:00'),
      difficulty: 'medium' as any
    }
  ];

  const [activeCompetitions, setActiveCompetitions] = useState<CompetitionSettings[]>([
    {
      duration: 60,
      textId: 'comp-1',
      startTime: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes from now
      participants: ['SpeedDemon', 'TypingNinja', 'You']
    },
    {
      duration: 120,
      textId: 'comp-2',
      startTime: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes from now
      participants: ['KeyboardWarrior', 'FastFingers']
    }
  ]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-gray-600 dark:text-gray-400">#{rank}</span>;
    }
  };

  
  const formatTimeRemaining = (startTime: Date) => {
    const now = new Date();
    const diff = startTime.getTime() - now.getTime();
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    }
    return `${seconds}s`;
  };

  const createCompetition = () => {
    if (!competitionName.trim()) {
      alert('Please enter a competition name');
      return;
    }

    const newCompetition: CompetitionSettings = {
      duration,
      textId: `comp-${Date.now()}`,
      startTime: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes from now
      participants: ['You']
    };

    setActiveCompetitions(prev => [...prev, newCompetition]);
    setActiveTab('join');
    setCompetitionName('');
  };

  const joinCompetition = (competition: CompetitionSettings) => {
    setActiveCompetitions(prev =>
      prev.map(comp =>
        comp.textId === competition.textId
          ? { ...comp, participants: [...comp.participants, 'You'] }
          : comp
      )
    );
    alert(`Successfully joined competition starting in ${formatTimeRemaining(competition.startTime)}!`);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content fade-in">
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">
            <div className="icon-gradient-bg">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <h2>Competition Mode</h2>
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

        {/* Tabs */}
        <div className="competition-tabs">
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`competition-tab ${activeTab === 'leaderboard' ? 'active' : ''}`}
          >
            <Trophy className="w-5 h-5 inline mr-2" />
            Leaderboard
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`competition-tab ${activeTab === 'create' ? 'active' : ''}`}
          >
            <Star className="w-5 h-5 inline mr-2" />
            Create
          </button>
          <button
            onClick={() => setActiveTab('join')}
            className={`competition-tab ${activeTab === 'join' ? 'active' : ''}`}
          >
            <Users className="w-5 h-5 inline mr-2" />
            Join
          </button>
        </div>

        <div className="modal-body">
          {/* Leaderboard Tab */}
          {activeTab === 'leaderboard' && (
            <div>
              <div className="competition-stats-grid">
                <div className="stat-card competition-stat-card-yellow">
                  <div className="history-stat-content">
                    <div>
                      <p className="history-stat-label competition-stat-label-yellow">Top WPM</p>
                      <p className="history-stat-value competition-stat-label-yellow">125</p>
                    </div>
                    <div className="icon-bg">
                      <Trophy className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                <div className="stat-card competition-stat-card-blue">
                  <div className="history-stat-content">
                    <div>
                      <p className="history-stat-label competition-stat-label-blue">Total Competitors</p>
                      <p className="history-stat-value competition-stat-label-blue">1,247</p>
                    </div>
                    <div className="icon-bg">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                <div className="stat-card competition-stat-card-green">
                  <div className="history-stat-content">
                    <div>
                      <p className="history-stat-label competition-stat-label-green">Active Today</p>
                      <p className="history-stat-value competition-stat-label-green">89</p>
                    </div>
                    <div className="icon-bg">
                      <Clock className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="results-table-container">
                <div className="results-table-header">
                  <h3>Global Leaderboard</h3>
                </div>
                <div>
                  {leaderboardData.map((entry) => (
                    <div key={entry.rank} className="competition-leaderboard-entry">
                      <div className="flex items-center justify-between">
                        <div className="competition-rank-info">
                          {getRankIcon(entry.rank)}
                          <div className="competition-user-info">
                            <p className="competition-username">
                              {entry.username}
                            </p>
                            <div className="competition-meta">
                              <Clock className="w-3 h-3" />
                              <span>{entry.timestamp.toLocaleDateString()}</span>
                              <span className={`difficulty-badge difficulty-${entry.difficulty}`}>
                                {entry.difficulty}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="competition-stats">
                          <div className="competition-stat">
                            <p className="competition-stat-value">{entry.wpm}</p>
                            <p className="competition-stat-label-small">WPM</p>
                          </div>
                          <div className="competition-stat">
                            <p className="competition-stat-value">{entry.accuracy}%</p>
                            <p className="competition-stat-label-small">Accuracy</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Create Competition Tab */}
          {activeTab === 'create' && (
            <div className="competition-create-form">
              <div className="glass-card">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Create New Competition
                </h3>
                <div className="custom-form-section">
                  <div className="form-group">
                    <label className="form-label">
                      Competition Name
                    </label>
                    <input
                      type="text"
                      value={competitionName}
                      onChange={(e) => setCompetitionName(e.target.value)}
                      placeholder="Enter competition name"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Difficulty Level
                    </label>
                    <select
                      value={selectedDifficulty}
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                      className="form-select"
                    >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                      <option value="expert">Expert</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Duration (seconds)
                    </label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="form-select"
                    >
                      <option value={30}>30 seconds</option>
                      <option value={60}>1 minute</option>
                      <option value={120}>2 minutes</option>
                      <option value={300}>5 minutes</option>
                    </select>
                  </div>

                  <div className="competition-details">
                    <h4>Competition Details:</h4>
                    <ul>
                      <li>Competition starts in 5 minutes</li>
                      <li>All participants type the same text</li>
                      <li>Results are ranked by WPM, then accuracy</li>
                      <li>Leaderboard updates automatically</li>
                    </ul>
                  </div>

                  <button
                    onClick={createCompetition}
                    className="btn-competition-create"
                  >
                    Create Competition
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Join Competition Tab */}
          {activeTab === 'join' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">
                Active Competitions
              </h3>
              <div className="competition-active-grid">
                {activeCompetitions.map((competition, index) => (
                  <div key={competition.textId} className="competition-card">
                    <div className="competition-card-header">
                      <h4 className="competition-card-title">
                        Competition #{index + 1}
                      </h4>
                      <span className="competition-time-remaining">
                        Starts in {formatTimeRemaining(competition.startTime)}
                      </span>
                    </div>
                    <div className="competition-details-list">
                      <div className="competition-detail-item">
                        <span className="competition-detail-label">Duration:</span>
                        <span className="competition-detail-value">{competition.duration}s</span>
                      </div>
                      <div className="competition-detail-item">
                        <span className="competition-detail-label">Participants:</span>
                        <span className="competition-detail-value">{competition.participants.length}</span>
                      </div>
                      <div className="competition-detail-item">
                        <span className="competition-detail-label">Difficulty:</span>
                        <span className="competition-detail-value">{selectedDifficulty}</span>
                      </div>
                    </div>
                    <div className="competition-participants">
                      {competition.participants.slice(0, 5).map((participant, i) => (
                        <div
                          key={i}
                          className="participant-avatar"
                        >
                          {participant.charAt(0).toUpperCase()}
                        </div>
                      ))}
                      {competition.participants.length > 5 && (
                        <div className="participant-avatar">
                          +{competition.participants.length - 5}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => joinCompetition(competition)}
                      disabled={competition.participants.includes('You')}
                      className="btn-join"
                    >
                      {competition.participants.includes('You') ? 'Joined' : 'Join Competition'}
                    </button>
                  </div>
                ))}
              </div>

              {activeCompetitions.length === 0 && (
                <div className="no-competitions">
                  <Trophy className="no-competitions-icon" />
                  <p>No active competitions at the moment.</p>
                  <p className="text-sm">Create a new one or check back later!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompetitionMode;