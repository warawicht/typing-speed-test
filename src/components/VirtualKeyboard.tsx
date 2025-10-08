import React, { useState, useEffect } from 'react';
import { getKeyboardLayout } from '../data/keyboardLayouts';

interface VirtualKeyboardProps {
  userInput: string;
  targetText: string;
  currentIndex: number;
  errors: Set<number>;
  layout?: string;
}

const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  userInput,
  targetText,
  currentIndex,
  errors,
  layout = 'qwerty'
}) => {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const keyboardLayout = getKeyboardLayout(layout);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setPressedKeys(prev => new Set(prev).add(e.key.toLowerCase()));
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setPressedKeys(prev => {
        const newSet = new Set(prev);
        newSet.delete(e.key.toLowerCase());
        return newSet;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const getKeyClass = (key: string) => {
    const isPressed = pressedKeys.has(key.toLowerCase()) ||
                     (key === ' ' && pressedKeys.has(' ')) ||
                     (key === 'Shift' && pressedKeys.has('shift')) ||
                     (key === 'Ctrl' && pressedKeys.has('control')) ||
                     (key === 'Alt' && pressedKeys.has('alt')) ||
                     (key === 'Tab' && pressedKeys.has('tab')) ||
                     (key === 'Enter' && pressedKeys.has('enter')) ||
                     (key === 'Backspace' && pressedKeys.has('backspace')) ||
                     (key === 'CapsLock' && pressedKeys.has('capslock'));

    const expectedChar = currentIndex < targetText.length ? targetText[currentIndex] : null;
    const isExpectedKey = expectedChar && key.toLowerCase() === expectedChar.toLowerCase();

    const hasError = currentIndex > 0 && errors.has(currentIndex - 1);
    const wasErrorKey = hasError && userInput[currentIndex - 1] &&
                       key.toLowerCase() === userInput[currentIndex - 1].toLowerCase();

    return `
      relative inline-flex items-center justify-center
      px-2 py-3 m-0.5 text-xs font-semibold text-white
      bg-white/10 backdrop-blur-sm
      border border-white/20
      rounded-lg transition-all duration-200
      ${isPressed ? 'bg-white/30 transform scale-95 shadow-lg border-white/40' : ''}
      ${isExpectedKey && !isPressed ? 'bg-green-500/30 border-green-400/50 shadow-lg shadow-green-500/20' : ''}
      ${wasErrorKey ? 'bg-red-500/30 border-red-400/50 shadow-lg shadow-red-500/20' : ''}
      ${key === ' ' ? 'px-8' : ''}
      ${key === 'Backspace' || key === 'Tab' || key === 'CapsLock' || key === 'Enter' ? 'px-4' : ''}
      ${key === 'Shift' || key === 'Ctrl' || key === 'Alt' ? 'px-6' : ''}
      hover:bg-white/20 hover:border-white/30 hover:scale-105
      select-none cursor-pointer
    `;
  };

  const renderKeyRow = (row: string[], rowIndex: number) => {
    return (
      <div key={rowIndex} className="flex justify-center mb-1">
        {row.map((key, keyIndex) => (
          <div
            key={`${rowIndex}-${keyIndex}`}
            className={getKeyClass(key)}
          >
            {key === ' ' ? 'Space' : key}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="glass-card rounded-2xl p-6 fade-in">
      <h3 className="text-xl font-bold text-white mb-6 text-center">
        Virtual Keyboard
      </h3>
      <div className="max-w-5xl mx-auto">
        {keyboardLayout.rows.map((row, index) => renderKeyRow(row, index))}
      </div>
      <div className="mt-6 flex justify-center space-x-8 text-sm text-white/80">
        <div className="flex items-center space-x-3">
          <div className="w-4 h-4 bg-green-500/30 border border-green-400/50 rounded-lg"></div>
          <span>Expected</span>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-4 h-4 bg-white/30 border border-white/40 rounded-lg"></div>
          <span>Pressed</span>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-4 h-4 bg-red-500/30 border border-red-400/50 rounded-lg"></div>
          <span>Error</span>
        </div>
      </div>
    </div>
  );
};

export default React.memo(VirtualKeyboard);