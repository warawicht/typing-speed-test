import React, { useState } from 'react';
import { DifficultyLevel } from '../types';
import { Settings, Globe, Keyboard, Target } from 'lucide-react';

interface SettingsPanelProps {
  difficulty: DifficultyLevel;
  language: string;
  keyboardLayout: string;
  showKeyboard: boolean;
  onDifficultyChange: (difficulty: DifficultyLevel) => void;
  onLanguageChange: (language: string) => void;
  onKeyboardLayoutChange: (layout: string) => void;
  onToggleKeyboard: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  difficulty,
  language,
  keyboardLayout,
  showKeyboard,
  onDifficultyChange,
  onLanguageChange,
  onKeyboardLayoutChange,
  onToggleKeyboard
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'code', name: 'Programming', flag: '💻' },
    { code: 'symbols', name: 'Symbols', flag: '⌨️' }
  ];

  const keyboardLayouts = [
    { id: 'qwerty', name: 'QWERTY' },
    { id: 'dvorak', name: 'Dvorak' }
  ];

  const difficulties = [
    {
      level: DifficultyLevel.EASY,
      name: 'Easy',
      description: 'Simple words and short texts',
      color: 'difficulty-easy'
    },
    {
      level: DifficultyLevel.MEDIUM,
      name: 'Medium',
      description: 'Common words and moderate length',
      color: 'difficulty-medium'
    },
    {
      level: DifficultyLevel.HARD,
      name: 'Hard',
      description: 'Complex words and longer texts',
      color: 'difficulty-hard'
    },
    {
      level: DifficultyLevel.EXPERT,
      name: 'Expert',
      description: 'Technical terms and challenging texts',
      color: 'difficulty-expert'
    }
  ];

  return (
    <div className="relative">
      {/* Settings Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="settings-panel-button btn-hover"
      >
        <Settings className="w-6 h-6 text-white" />
      </button>

      {/* Settings Panel */}
      {isOpen && (
        <div className="settings-panel fade-in">
          <h3 className="result-title mb-4">
            Settings
          </h3>

          {/* Difficulty Selection */}
          <div className="settings-section">
            <div className="settings-section-header">
              <Target className="w-4 h-4 text-white" />
              <label className="settings-section-label">
                Difficulty Level
              </label>
            </div>
            <div className="settings-options-grid">
              {difficulties.map((diff) => (
                <button
                  key={diff.level}
                  onClick={() => onDifficultyChange(diff.level)}
                  className={`settings-option ${difficulty === diff.level ? 'active' : ''}`}
                >
                  <div className="settings-option-content">
                    <span className="settings-option-name">
                      {diff.name}
                    </span>
                    {difficulty === diff.level && (
                      <span className={`difficulty-badge ${diff.color}`}>
                        Active
                      </span>
                    )}
                  </div>
                  <p className="settings-option-description">
                    {diff.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Language Selection */}
          <div className="settings-section">
            <div className="settings-section-header">
              <Globe className="w-4 h-4 text-white" />
              <label className="settings-section-label">
                Language
              </label>
            </div>
            <div className="settings-options-grid">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => onLanguageChange(lang.code)}
                  className={`settings-option ${language === lang.code ? 'active' : ''}`}
                >
                  <div className="settings-language-option">
                    <span className="settings-language-flag">{lang.flag}</span>
                    <span className="settings-option-name">
                      {lang.name}
                    </span>
                    {language === lang.code && (
                      <div className="settings-indicator"></div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Keyboard Layout */}
          <div className="settings-section">
            <div className="settings-section-header">
              <Keyboard className="w-4 h-4 text-white" />
              <label className="settings-section-label">
                Keyboard Layout
              </label>
            </div>
            <select
              value={keyboardLayout}
              onChange={(e) => onKeyboardLayoutChange(e.target.value)}
              className="form-select"
            >
              {keyboardLayouts.map((layout) => (
                <option key={layout.id} value={layout.id}>
                  {layout.name}
                </option>
              ))}
            </select>
          </div>

          {/* Virtual Keyboard Toggle */}
          <div className="settings-section">
            <label className="settings-checkbox">
              <input
                type="checkbox"
                checked={showKeyboard}
                onChange={onToggleKeyboard}
              />
              <span className="settings-section-label">
                Show Virtual Keyboard
              </span>
            </label>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="btn-cancel w-full"
          >
            Close Settings
          </button>
        </div>
      )}

      {/* Overlay */}
      {isOpen && (
        <div
          className="settings-overlay"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default SettingsPanel;