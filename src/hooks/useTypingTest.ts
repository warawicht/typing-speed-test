import { useState, useEffect, useRef, useCallback } from 'react';
import { GameState, TestResult, TestText } from '../types';
import { generateTestResult } from '../utils/typingStats';

export const useTypingTest = (text: TestText) => {
  const [gameState, setGameState] = useState<GameState>({
    isStarted: false,
    isFinished: false,
    startTime: null,
    endTime: null,
    currentIndex: 0,
    userInput: '',
    errors: new Set(),
    corrections: new Set()
  });

  const [currentWPM, setCurrentWPM] = useState(0);
  const [currentAccuracy, setCurrentAccuracy] = useState(100);
  const [testResult, setTestResult] = useState<TestResult | null>(null);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const calculateRealTimeStats = useCallback(() => {
    if (!gameState.startTime || gameState.currentIndex === 0) return;

    const currentTime = Date.now();
    const timeElapsed = (currentTime - gameState.startTime) / 1000;
    const correctChars = Array.from({ length: gameState.currentIndex }, (_, i) => i)
      .filter(i => !gameState.errors.has(i)).length;

    const wpm = Math.round((correctChars / 5) / (timeElapsed / 60));
    const accuracy = Math.round((correctChars / gameState.currentIndex) * 100);

    setCurrentWPM(wpm);
    setCurrentAccuracy(accuracy);
  }, [gameState.startTime, gameState.currentIndex, gameState.errors]);

  useEffect(() => {
    if (gameState.isStarted && !gameState.isFinished) {
      intervalRef.current = setInterval(calculateRealTimeStats, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [gameState.isStarted, gameState.isFinished, calculateRealTimeStats]);

  const startTest = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isStarted: true,
      startTime: Date.now()
    }));
  }, []);

  const handleInput = useCallback((input: string) => {
    if (gameState.isFinished) return;

    if (!gameState.isStarted) {
      startTest();
    }

    const newErrors = new Set<number>();
    const newCorrections = new Set<number>();

    // Check each character
    for (let i = 0; i < input.length; i++) {
      if (input[i] !== text.content[i]) {
        newErrors.add(i);
      } else if (gameState.errors.has(i)) {
        newCorrections.add(i);
      }
    }

    setGameState(prev => ({
      ...prev,
      userInput: input,
      currentIndex: input.length,
      errors: newErrors,
      corrections: newCorrections
    }));

    // Check if test is completed
    if (input.length === text.content.length) {
      const endTime = Date.now();
      const result = generateTestResult(
        input,
        text.content,
        gameState.startTime || endTime,
        endTime,
        text.difficulty,
        text.language
      );

      setTestResult(result);
      setGameState(prev => ({
        ...prev,
        isFinished: true,
        endTime
      }));
    }
  }, [gameState.isFinished, gameState.isStarted, gameState.startTime, gameState.errors, text, startTest]);

  const resetTest = useCallback(() => {
    setGameState({
      isStarted: false,
      isFinished: false,
      startTime: null,
      endTime: null,
      currentIndex: 0,
      userInput: '',
      errors: new Set(),
      corrections: new Set()
    });
    setCurrentWPM(0);
    setCurrentAccuracy(100);
    setTestResult(null);
  }, []);

  const getCharacterClass = useCallback((index: number) => {
    if (index < gameState.currentIndex) {
      if (gameState.errors.has(index)) {
        return 'error';
      } else if (gameState.corrections.has(index)) {
        return 'corrected';
      } else {
        return 'correct';
      }
    } else if (index === gameState.currentIndex) {
      return 'current';
    }
    return 'untyped';
  }, [gameState.currentIndex, gameState.errors, gameState.corrections]);

  return {
    gameState,
    currentWPM,
    currentAccuracy,
    testResult,
    handleInput,
    resetTest,
    startTest,
    getCharacterClass
  };
};