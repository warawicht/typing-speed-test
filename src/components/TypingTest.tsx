import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Play, RotateCw, Clock, Target, TrendingUp } from 'lucide-react';
import { useTypingTest } from '../hooks/useTypingTest';
import { TestText } from '../types';

interface TypingTestProps {
  text: TestText;
  onComplete: (result: any) => void;
}

const TypingTest: React.FC<TypingTestProps> = ({ text, onComplete }) => {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  const {
    gameState,
    currentWPM,
    currentAccuracy,
    testResult,
    handleInput,
    resetTest,
    startTest,
    getCharacterClass
  } = useTypingTest(text);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (testResult) {
      onComplete(testResult);
    }
  }, [testResult, onComplete]);

  // Optimize expensive time calculation
  const elapsedTime = useMemo(() => {
    return gameState.startTime ? Math.round((Date.now() - gameState.startTime) / 1000) : 0;
  }, [gameState.startTime]);

  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    if (newValue.length <= text.content.length) {
      handleInput(newValue);
    }
  };

  const handleStart = () => {
    startTest();
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleReset = () => {
    resetTest();
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const renderText = () => {
    return text.content.split('').map((char, index) => {
      const className = getCharacterClass(index);
      return (
        <span
          key={index}
          className={`
            ${className === 'correct' ? 'character-correct' : ''}
            ${className === 'error' ? 'character-error' : ''}
            ${className === 'corrected' ? 'character-error' : ''}
            ${className === 'current' ? 'character-current' : ''}
            ${className === 'untyped' ? 'character-untyped' : ''}
          `}
        >
          {char}
        </span>
      );
    });
  };

  return (
    <div className="container">
      {/* Stats Display */}
      <div className="stats-grid fade-in">
        <div className="stat-card">
          <div className="stat-label">
            <div className="icon-bg">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <span>Time</span>
          </div>
          <div className="stat-value">
            {elapsedTime}s
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            <div className="icon-bg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span>WPM</span>
          </div>
          <div className="stat-value">
            {currentWPM}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            <div className="icon-bg">
              <Target className="w-5 h-5 text-white" />
            </div>
            <span>Accuracy</span>
          </div>
          <div className="stat-value">
            {currentAccuracy}%
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            <div className="icon-bg">
              <div className="w-5 h-5 bg-white/30 rounded"></div>
            </div>
            <span>Progress</span>
          </div>
          <div className="stat-value">
            {gameState.currentIndex}/{text.content.length}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8 fade-in">
        <div className="glass-card rounded-full p-1">
          <div
            className="progress-bar h-2 rounded-full transition-all duration-300"
            style={{ width: `${(gameState.currentIndex / text.content.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Main Test Area */}
      <div className="test-area fade-in">
        {/* Text Display */}
        <div className="mb-8">
          <div className="text-display typing-text">
            {renderText()}
          </div>
        </div>

        {/* Input Area */}
        {!gameState.isStarted && (
          <div className="text-center mb-6 fade-in">
            <button
              onClick={handleStart}
              className="btn btn-primary"
            >
              <Play className="w-6 h-6" />
              <span>Start Typing</span>
            </button>
          </div>
        )}

        {gameState.isStarted && (
          <div className="relative fade-in">
            <textarea
              ref={inputRef}
              value={gameState.userInput}
              onChange={handleTextAreaChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              disabled={gameState.isFinished}
              placeholder="Start typing the text above..."
              className="text-input"
              rows={4}
            />
            {!isFocused && !gameState.isFinished && (
              <div className="input-overlay">
                <p>Click to focus and start typing...</p>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        {gameState.isStarted && (
          <div className="flex justify-end mt-6 fade-in">
            <button
              onClick={handleReset}
              className="btn btn-hover"
            >
              <RotateCw className="w-5 h-5" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>

      {/* Instructions */}
      {!gameState.isStarted && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">How to use:</h3>
          <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <li>• Click "Start Typing" or just start typing in the text area</li>
            <li>• Type the text exactly as shown, including punctuation and capitalization</li>
            <li>• Green text = correct, Red text = error, Yellow = corrected</li>
            <li>• Your WPM and accuracy are calculated in real-time</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default TypingTest;