# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based typing speed test application built with TypeScript. The app features real-time WPM/accuracy tracking, multiple difficulty levels, virtual keyboard support, theme switching, test history, custom tests, and competition mode.

## Development Commands

- `npm start` - Start development server (runs on http://localhost:3000)
- `npm test` - Run tests in interactive watch mode
- `npm run build` - Build production version
- `npm run eject` - Eject from Create React App (one-way operation)

## Architecture Overview

### State Management
- **App State**: Centralized in App.tsx with useState hooks
- **Typing Logic**: Encapsulated in `useTypingTest` custom hook (`src/hooks/useTypingTest.ts`)
- **Theme Context**: React Context for dark/light theme switching (`src/contexts/ThemeContext.tsx`)

### Core Components Structure
- **App.tsx**: Main application component with routing and state orchestration
- **TypingTest.tsx**: Core typing test interface
- **VirtualKeyboard.tsx**: On-screen keyboard visualization
- **ResultScreen.tsx**: Post-test results display
- **SettingsPanel.tsx**: Configuration panel for difficulty, language, etc.
- **TestHistory.tsx**: Historical test results modal
- **CustomTest.tsx**: Custom test creation interface
- **CompetitionMode.tsx**: Competitive typing features
- **ErrorBoundary.tsx**: Error handling wrapper

### Data Flow
1. Test text flows from `App.tsx` ’ `TypingTest.tsx` ’ `useTypingTest` hook
2. User input handled by `useTypingTest` hook with real-time WPM/accuracy calculation
3. Test results flow back to App.tsx for storage in localStorage
4. Settings state managed in App.tsx and passed down to child components

### Key Types & Interfaces (`src/types/index.ts`)
- `TestResult`: Complete test outcome data
- `TestText`: Test text metadata and content
- `GameState`: Real-time typing test state
- `DifficultyLevel`: Enum for test difficulty levels
- `UserStats`: User statistics aggregation

### Utilities (`src/utils/`)
- `typingStats.ts`: Core WPM/accuracy calculations and test result generation
- `storage.ts`: LocalStorage management utilities

### Data (`src/data/`)
- Test texts and language configurations

## Key Features Implementation

### Real-time Statistics
The `useTypingTest` hook calculates WPM and accuracy every 100ms using:
- WPM formula: `(correctChars / 5) / (timeElapsed / 60)`
- Accuracy formula: `(correctChars / totalTypedChars) * 100`

### Character State Tracking
Each character is tracked with states: `correct`, `error`, `corrected`, `current`, `untyped`

### LocalStorage Integration
- Test results persisted under `typingTestResults`
- Keyboard visibility preference under `showKeyboard`

## Testing
- Uses React Testing Library with Jest
- Tests located in `src/` alongside components
- Run with `npm test` for interactive watch mode

## Styling
- CSS modules with Tailwind-like utility classes
- Theme-aware styling with CSS variables
- Responsive design with mobile-first approach

## Dependencies
- React 19.2.0 with TypeScript
- Chart.js for data visualization
- Lucide React for icons
- Create React App for build tooling