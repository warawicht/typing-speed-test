import React, { useState, useEffect } from 'react';
import { DifficultyLevel, TestResult, TestText } from './types';
import { getRandomText } from './data/texts';
import TypingTest from './components/TypingTest';
import VirtualKeyboard from './components/VirtualKeyboard';
import ResultScreen from './components/ResultScreen';
import SettingsPanel from './components/SettingsPanel';
import TestHistory from './components/TestHistory';
import CustomTest from './components/CustomTest';
import CompetitionMode from './components/CompetitionMode';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { History, Plus, Trophy, Keyboard, Moon, Sun } from 'lucide-react';

const AppContent: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const [currentText, setCurrentText] = useState<TestText>(() =>
    getRandomText(DifficultyLevel.MEDIUM)
  );
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(DifficultyLevel.MEDIUM);
  const [language, setLanguage] = useState('en');
  const [keyboardLayout, setKeyboardLayout] = useState('qwerty');
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showCustomTest, setShowCustomTest] = useState(false);
  const [showCompetition, setShowCompetition] = useState(false);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [currentResult, setCurrentResult] = useState<TestResult | null>(null);

  useEffect(() => {
    const savedResults = localStorage.getItem('typingTestResults');
    if (savedResults) {
      setTestResults(JSON.parse(savedResults));
    }

    const savedKeyboard = localStorage.getItem('showKeyboard');
    if (savedKeyboard) {
      setShowKeyboard(JSON.parse(savedKeyboard));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('typingTestResults', JSON.stringify(testResults));
  }, [testResults]);

  useEffect(() => {
    localStorage.setItem('showKeyboard', JSON.stringify(showKeyboard));
  }, [showKeyboard]);

  const handleNewText = () => {
    setCurrentText(getRandomText(difficulty, language));
    setCurrentResult(null);
  };

  const handleTestComplete = (result: TestResult) => {
    setCurrentResult(result);
    setTestResults(prev => [...prev, result]);
  };

  const handleCustomTestCreate = (test: TestText) => {
    setCurrentText(test);
    setCurrentResult(null);
  };

  const handleDifficultyChange = (newDifficulty: DifficultyLevel) => {
    setDifficulty(newDifficulty);
    setCurrentText(getRandomText(newDifficulty, language));
    setCurrentResult(null);
  };

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
    setCurrentText(getRandomText(difficulty, newLanguage));
    setCurrentResult(null);
  };

  return (
    <div className="min-h-screen transition-all duration-300">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="header-logo fade-in">
              <div className="icon-gradient-bg">
                <Keyboard className="w-6 h-6 text-white" />
              </div>
              <h1 className="title-gradient">
                Typing Speed Test
              </h1>
            </div>

            <nav className="header-nav">
              <button
                onClick={() => setShowHistory(true)}
                className="btn btn-hover"
              >
                <History className="w-4 h-4" />
                <span className="hidden sm:inline">History</span>
              </button>

              <button
                onClick={() => setShowCustomTest(true)}
                className="btn btn-hover"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Custom</span>
              </button>

              <button
                onClick={() => setShowCompetition(true)}
                className="btn btn-hover"
              >
                <Trophy className="w-4 h-4" />
                <span className="hidden sm:inline">Competition</span>
              </button>

              <button
                onClick={toggleTheme}
                className="btn btn-hover"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-yellow-400" />
                ) : (
                  <Moon className="w-4 h-4 text-blue-300" />
                )}
                <span className="hidden sm:inline">
                  {isDark ? 'Light' : 'Dark'}
                </span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="slide-in">
          {!currentResult ? (
            <TypingTest
              text={currentText}
              onComplete={handleTestComplete}
            />
          ) : (
            <ResultScreen
              result={currentResult}
              onRetry={() => setCurrentResult(null)}
              onNextTest={handleNewText}
            />
          )}

          {/* Virtual Keyboard */}
          {showKeyboard && !currentResult && (
            <div className="mt-8 fade-in">
              <VirtualKeyboard
                userInput={''}
                targetText={currentText.content}
                currentIndex={0}
                errors={new Set()}
                layout={keyboardLayout}
              />
            </div>
          )}
        </div>
      </main>

      {/* Settings Panel */}
      <SettingsPanel
        difficulty={difficulty}
        language={language}
        keyboardLayout={keyboardLayout}
        showKeyboard={showKeyboard}
        onDifficultyChange={handleDifficultyChange}
        onLanguageChange={handleLanguageChange}
        onKeyboardLayoutChange={setKeyboardLayout}
        onToggleKeyboard={() => setShowKeyboard(!showKeyboard)}
      />

      {/* Modals */}
      {showHistory && (
        <TestHistory
          results={testResults}
          onClose={() => setShowHistory(false)}
        />
      )}

      {showCustomTest && (
        <CustomTest
          onCreateTest={handleCustomTestCreate}
          onClose={() => setShowCustomTest(false)}
        />
      )}

      {showCompetition && (
        <CompetitionMode
          onClose={() => setShowCompetition(false)}
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;