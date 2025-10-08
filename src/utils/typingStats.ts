import { TestResult, DifficultyLevel } from '../types';

export const calculateWPM = (correctChars: number, timeSeconds: number): number => {
  if (timeSeconds === 0) return 0;
  const wordsTyped = correctChars / 5; // Standard: 5 characters = 1 word
  const minutes = timeSeconds / 60;
  return Math.round(wordsTyped / minutes);
};

export const calculateAccuracy = (correctChars: number, totalChars: number): number => {
  if (totalChars === 0) return 100;
  return Math.round((correctChars / totalChars) * 100);
};

export const generateTestResult = (
  userInput: string,
  originalText: string,
  startTime: number,
  endTime: number,
  difficulty: DifficultyLevel,
  language: string
): TestResult => {
  const timeSeconds = (endTime - startTime) / 1000;
  const totalChars = originalText.length;

  let correctChars = 0;
  let incorrectChars = 0;

  for (let i = 0; i < Math.min(userInput.length, originalText.length); i++) {
    if (userInput[i] === originalText[i]) {
      correctChars++;
    } else {
      incorrectChars++;
    }
  }

  // Count extra characters as errors
  if (userInput.length > originalText.length) {
    incorrectChars += userInput.length - originalText.length;
  }

  const wpm = calculateWPM(correctChars, timeSeconds);
  const accuracy = calculateAccuracy(correctChars, totalChars);

  return {
    id: Date.now().toString(),
    wpm,
    accuracy,
    correctChars,
    incorrectChars,
    totalChars,
    timeSeconds,
    timestamp: new Date(),
    difficulty,
    language
  };
};

export const calculateUserStats = (results: TestResult[]) => {
  if (results.length === 0) {
    return {
      averageWPM: 0,
      averageAccuracy: 0,
      testsCompleted: 0,
      totalTimeSpent: 0,
      bestWPM: 0,
      recentResults: []
    };
  }

  const totalWPM = results.reduce((sum, result) => sum + result.wpm, 0);
  const totalAccuracy = results.reduce((sum, result) => sum + result.accuracy, 0);
  const totalTime = results.reduce((sum, result) => sum + result.timeSeconds, 0);
  const bestWPM = Math.max(...results.map(result => result.wpm));

  return {
    averageWPM: Math.round(totalWPM / results.length),
    averageAccuracy: Math.round(totalAccuracy / results.length),
    testsCompleted: results.length,
    totalTimeSpent: totalTime,
    bestWPM,
    recentResults: results.slice(-10).reverse() // Last 10 results
  };
};