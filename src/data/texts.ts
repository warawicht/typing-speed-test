import { TestText, DifficultyLevel } from '../types';

export const sampleTexts: TestText[] = [
  // English texts
  {
    id: 'en-easy-1',
    content: 'The quick brown fox jumps over the lazy dog near the peaceful river bank.',
    difficulty: DifficultyLevel.EASY,
    language: 'en',
    wordCount: 15
  },
  {
    id: 'en-easy-2',
    content: 'A journey of a thousand miles begins with a single step forward.',
    difficulty: DifficultyLevel.EASY,
    language: 'en',
    wordCount: 11
  },
  {
    id: 'en-medium-1',
    content: 'In the heart of the bustling city, where skyscrapers touch the clouds and streets never sleep, dreams are both made and broken every single day.',
    difficulty: DifficultyLevel.MEDIUM,
    language: 'en',
    wordCount: 24
  },
  {
    id: 'en-medium-2',
    content: 'Technology has revolutionized the way we communicate, work, and live our daily lives in this interconnected digital world.',
    difficulty: DifficultyLevel.MEDIUM,
    language: 'en',
    wordCount: 19
  },
  {
    id: 'en-hard-1',
    content: 'The implementation of sophisticated algorithms in machine learning systems requires a deep understanding of mathematical concepts, statistical models, and computational paradigms that govern their behavior.',
    difficulty: DifficultyLevel.HARD,
    language: 'en',
    wordCount: 29
  },
  {
    id: 'en-expert-1',
    content: 'Quantum computing leverages quantum mechanical phenomena such as superposition and entanglement to perform operations on data, potentially solving certain computational problems exponentially faster than classical computers and revolutionizing fields like cryptography, drug discovery, and artificial intelligence.',
    difficulty: DifficultyLevel.EXPERT,
    language: 'en',
    wordCount: 39
  },

  // Programming code snippets
  {
    id: 'code-easy-1',
    content: 'function greet(name) { return "Hello, " + name + "!"; } console.log(greet("World"));',
    difficulty: DifficultyLevel.EASY,
    language: 'code',
    wordCount: 8
  },
  {
    id: 'code-medium-1',
    content: 'const fetchData = async (url) => { try { const response = await fetch(url); return await response.json(); } catch (error) { console.error("Error:", error); } };',
    difficulty: DifficultyLevel.MEDIUM,
    language: 'code',
    wordCount: 18
  },
  {
    id: 'code-hard-1',
    content: 'class BinarySearchTree { constructor(value = null) { this.value = value; this.left = null; this.right = null; } insert(value) { if (value < this.value) { this.left ? this.left.insert(value) : this.left = new BinarySearchTree(value); } else { this.right ? this.right.insert(value) : this.right = new BinarySearchTree(value); } } }',
    difficulty: DifficultyLevel.HARD,
    language: 'code',
    wordCount: 35
  },

  // Mixed characters and symbols
  {
    id: 'symbols-medium-1',
    content: 'Email: user@example.com | Phone: +1 (555) 123-4567 | Website: https://example.com/path?query=value',
    difficulty: DifficultyLevel.MEDIUM,
    language: 'symbols',
    wordCount: 8
  },
  {
    id: 'symbols-hard-1',
    content: 'const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/; // Email validation pattern',
    difficulty: DifficultyLevel.HARD,
    language: 'symbols',
    wordCount: 10
  }
];

export const getTextByDifficulty = (difficulty: DifficultyLevel, language: string = 'en'): TestText[] => {
  return sampleTexts.filter(text =>
    text.difficulty === difficulty && text.language === language
  );
};

export const getRandomText = (difficulty: DifficultyLevel, language: string = 'en'): TestText => {
  const texts = getTextByDifficulty(difficulty, language);
  return texts[Math.floor(Math.random() * texts.length)];
};