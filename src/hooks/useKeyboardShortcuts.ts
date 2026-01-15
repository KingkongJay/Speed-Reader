import { useEffect } from 'react';
import { useAppStore } from '../store/store';

/**
 * Custom hook for managing keyboard shortcuts
 */
export function useKeyboardShortcuts() {
  const {
    isPlaying,
    setIsPlaying,
    restart,
    skipWords,
    adjustWPM,
    processedWords,
    toggleHelp,
  } = useAppStore();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in an input/textarea
      const target = event.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      switch (event.key) {
        case ' ':
        case 'Spacebar':
          event.preventDefault();
          if (processedWords.length > 0) {
            setIsPlaying(!isPlaying);
          }
          break;

        case 'r':
        case 'R':
          event.preventDefault();
          restart();
          break;

        case 'ArrowRight':
          event.preventDefault();
          skipWords(10);
          break;

        case 'ArrowLeft':
          event.preventDefault();
          skipWords(-10);
          break;

        case 'ArrowUp':
          event.preventDefault();
          adjustWPM(25);
          break;

        case 'ArrowDown':
          event.preventDefault();
          adjustWPM(-25);
          break;

        case '?':
          event.preventDefault();
          toggleHelp();
          break;

        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPlaying, setIsPlaying, restart, skipWords, adjustWPM, processedWords, toggleHelp]);
}

export const KEYBOARD_SHORTCUTS = [
  { key: 'Space', description: 'Play/Pause' },
  { key: 'R', description: 'Restart from beginning' },
  { key: '→', description: 'Skip forward 10 words' },
  { key: '←', description: 'Skip backward 10 words' },
  { key: '↑', description: 'Increase speed by 25 WPM' },
  { key: '↓', description: 'Decrease speed by 25 WPM' },
  { key: '?', description: 'Show/hide help' },
];
