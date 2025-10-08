import React from 'react';
import { TestResult } from '../types';
import { Trophy, Target, Clock, TrendingUp, RotateCw, Share2 } from 'lucide-react';

interface ResultScreenProps {
  result: TestResult;
  onRetry: () => void;
  onNextTest: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ result, onRetry, onNextTest }) => {
  const getWPMRating = (wpm: number) => {
    if (wpm >= 80) return { rating: 'Exceptional', color: 'rating-purple' };
    if (wpm >= 60) return { rating: 'Excellent', color: 'rating-green' };
    if (wpm >= 40) return { rating: 'Good', color: 'rating-blue' };
    if (wpm >= 20) return { rating: 'Average', color: 'rating-yellow' };
    return { rating: 'Needs Practice', color: 'rating-red' };
  };

  const getAccuracyRating = (accuracy: number) => {
    if (accuracy >= 98) return { rating: 'Perfect', color: 'rating-purple' };
    if (accuracy >= 95) return { rating: 'Excellent', color: 'rating-green' };
    if (accuracy >= 90) return { rating: 'Good', color: 'rating-blue' };
    if (accuracy >= 80) return { rating: 'Fair', color: 'rating-yellow' };
    return { rating: 'Needs Improvement', color: 'rating-red' };
  };

  const wpmRating = getWPMRating(result.wpm);
  const accuracyRating = getAccuracyRating(result.accuracy);

  const shareResults = () => {
    const text = `I just typed ${result.wpm} WPM with ${result.accuracy}% accuracy on a typing test! 🚀`;
    if (navigator.share) {
      navigator.share({
        title: 'Typing Test Results',
        text: text
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    }
  };

  return (
    <div className="result-screen">
      <div className="result-card fade-in">
        {/* Header */}
        <div className="result-header">
          <div className="result-trophy">
            <Trophy className="w-10 h-10 text-yellow-400" />
          </div>
          <h2 className="result-title">
            Test Completed!
          </h2>
          <p className="result-subtitle">
            Difficulty: {result.difficulty.charAt(0).toUpperCase() + result.difficulty.slice(1)} |
            Language: {result.language.toUpperCase()}
          </p>
        </div>

        {/* Main Stats Grid */}
        <div className="result-stats-grid">
          {/* WPM Card */}
          <div className="result-stat-card result-stat-blue">
            <div className="result-stat-header">
              <TrendingUp className="w-8 h-8 text-blue-400" />
              <span className={`result-stat-label ${wpmRating.color}`}>
                {wpmRating.rating}
              </span>
            </div>
            <div className="result-stat-value">
              {result.wpm}
            </div>
            <div className="result-stat-label">
              Words Per Minute
            </div>
          </div>

          {/* Accuracy Card */}
          <div className="result-stat-card result-stat-green">
            <div className="result-stat-header">
              <Target className="w-8 h-8 text-green-400" />
              <span className={`result-stat-label ${accuracyRating.color}`}>
                {accuracyRating.rating}
              </span>
            </div>
            <div className="result-stat-value">
              {result.accuracy}%
            </div>
            <div className="result-stat-label">
              Accuracy
            </div>
          </div>

          {/* Time Card */}
          <div className="result-stat-card result-stat-purple">
            <div className="result-stat-header">
              <Clock className="w-8 h-8 text-purple-400" />
            </div>
            <div className="result-stat-value">
              {result.timeSeconds}s
            </div>
            <div className="result-stat-label">
              Time Taken
            </div>
          </div>

          {/* Characters Card */}
          <div className="result-stat-card result-stat-orange">
            <div className="result-stat-value">
              {result.correctChars}/{result.totalChars}
            </div>
            <div className="result-stat-label mb-1">
              Correct Characters
            </div>
            <div className="result-stat-label" style={{color: '#f87171'}}>
              {result.incorrectChars} errors
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="result-performance-section">
          <div className="result-performance-header">
            <span>Overall Performance</span>
            <span>{Math.round((result.wpm / 100) * 50 + (result.accuracy / 100) * 50)}%</span>
          </div>
          <div className="result-performance-bar">
            <div
              className="result-performance-fill"
              style={{ width: `${Math.round((result.wpm / 100) * 50 + (result.accuracy / 100) * 50)}%` }}
            ></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="result-actions">
          <button
            onClick={onRetry}
            className="result-button result-button-blue"
          >
            <RotateCw className="w-5 h-5" />
            <span>Try Again</span>
          </button>

          <button
            onClick={onNextTest}
            className="result-button result-button-green"
          >
            <span>Next Test</span>
          </button>

          <button
            onClick={shareResults}
            className="result-button result-button-purple"
          >
            <Share2 className="w-5 h-5" />
            <span>Share</span>
          </button>
        </div>

        {/* Tips */}
        <div className="result-tips">
          <h3>Tips for Improvement:</h3>
          <ul>
            {result.wpm < 40 && <li>• Focus on accuracy first, speed will come with practice</li>}
            {result.accuracy < 90 && <li>• Slow down to improve accuracy, then gradually increase speed</li>}
            {result.wpm >= 40 && result.accuracy >= 90 && <li>• Great job! Try increasing difficulty for more challenge</li>}
            <li>• Practice regularly to build muscle memory</li>
            <li>• Focus on proper hand positioning and posture</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ResultScreen);