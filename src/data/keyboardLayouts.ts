import { KeyboardLayout } from '../types';

export const keyboardLayouts: KeyboardLayout[] = [
  {
    id: 'qwerty',
    name: 'QWERTY',
    rows: [
      ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
      ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
      ['CapsLock', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter'],
      ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'Shift'],
      ['Ctrl', 'Alt', 'Space', 'Alt', 'Ctrl']
    ]
  },
  {
    id: 'dvorak',
    name: 'Dvorak',
    rows: [
      ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '[', ']', 'Backspace'],
      ['Tab', "'", ',', '.', 'p', 'y', 'f', 'g', 'c', 'r', 'l', '/', '=', '\\'],
      ['CapsLock', 'a', 'o', 'e', 'u', 'i', 'd', 'h', 't', 'n', 's', '-', 'Enter'],
      ['Shift', ';', 'q', 'j', 'k', 'x', 'b', 'm', 'w', 'v', 'z', 'Shift'],
      ['Ctrl', 'Alt', 'Space', 'Alt', 'Ctrl']
    ]
  }
];

export const getKeyboardLayout = (layoutId: string = 'qwerty'): KeyboardLayout => {
  return keyboardLayouts.find(layout => layout.id === layoutId) || keyboardLayouts[0];
};