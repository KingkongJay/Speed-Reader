import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AppState,
  VisualSettings,
  ReadingSettings,
  Bookmark,
  Statistics,
} from '../types';
import {
  DEFAULT_VISUAL_SETTINGS,
  DEFAULT_READING_SETTINGS,
  DEFAULT_STATISTICS,
} from '../types';

interface AppStore extends AppState {
  // Actions for text management
  setOriginalText: (text: string, fileName: string) => void;
  setProcessedWords: (words: string[]) => void;

  // Actions for playback
  setIsPlaying: (playing: boolean) => void;
  setCurrentWordIndex: (index: number) => void;
  nextWord: () => void;
  previousWord: () => void;
  skipWords: (count: number) => void;
  restart: () => void;

  // Actions for settings
  setVisualSettings: (settings: Partial<VisualSettings>) => void;
  setReadingSettings: (settings: Partial<ReadingSettings>) => void;
  setWPM: (wpm: number) => void;
  adjustWPM: (delta: number) => void;

  // Actions for bookmarks
  addBookmark: (note: string) => void;
  removeBookmark: (id: string) => void;

  // Actions for statistics
  updateStatistics: (stats: Partial<Statistics>) => void;
  resetStatistics: () => void;

  // Actions for UI
  toggleSettings: () => void;
  toggleHelp: () => void;
  toggleStatistics: () => void;

  // Actions for reset
  reset: () => void;
}

const initialState: AppState = {
  originalText: '',
  processedWords: [],
  fileName: '',
  isPlaying: false,
  currentWordIndex: 0,
  visualSettings: DEFAULT_VISUAL_SETTINGS,
  readingSettings: DEFAULT_READING_SETTINGS,
  bookmarks: [],
  statistics: DEFAULT_STATISTICS,
  showSettings: false,
  showHelp: false,
  showStatistics: false,
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Text management
      setOriginalText: (text, fileName) =>
        set({ originalText: text, fileName, currentWordIndex: 0 }),

      setProcessedWords: (words) =>
        set({ processedWords: words, currentWordIndex: 0 }),

      // Playback
      setIsPlaying: (playing) => set({ isPlaying: playing }),

      setCurrentWordIndex: (index) => {
        const { processedWords } = get();
        const clampedIndex = Math.max(0, Math.min(index, processedWords.length - 1));
        set({ currentWordIndex: clampedIndex });
      },

      nextWord: () => {
        const { currentWordIndex, processedWords } = get();
        if (currentWordIndex < processedWords.length - 1) {
          set({ currentWordIndex: currentWordIndex + 1 });
        } else {
          set({ isPlaying: false });
        }
      },

      previousWord: () => {
        const { currentWordIndex } = get();
        if (currentWordIndex > 0) {
          set({ currentWordIndex: currentWordIndex - 1 });
        }
      },

      skipWords: (count) => {
        const { currentWordIndex, processedWords } = get();
        const newIndex = Math.max(
          0,
          Math.min(currentWordIndex + count, processedWords.length - 1)
        );
        set({ currentWordIndex: newIndex });
      },

      restart: () => set({ currentWordIndex: 0, isPlaying: false }),

      // Settings
      setVisualSettings: (settings) =>
        set((state) => ({
          visualSettings: { ...state.visualSettings, ...settings },
        })),

      setReadingSettings: (settings) =>
        set((state) => ({
          readingSettings: { ...state.readingSettings, ...settings },
        })),

      setWPM: (wpm) => {
        const clampedWPM = Math.max(50, Math.min(wpm, 1000));
        set((state) => ({
          readingSettings: { ...state.readingSettings, wpm: clampedWPM },
        }));
      },

      adjustWPM: (delta) => {
        const { readingSettings } = get();
        const newWPM = Math.max(50, Math.min(readingSettings.wpm + delta, 1000));
        set((state) => ({
          readingSettings: { ...state.readingSettings, wpm: newWPM },
        }));
      },

      // Bookmarks
      addBookmark: (note) => {
        const { currentWordIndex, bookmarks } = get();
        const newBookmark: Bookmark = {
          id: Date.now().toString(),
          position: currentWordIndex,
          note,
          timestamp: Date.now(),
        };
        set({ bookmarks: [...bookmarks, newBookmark] });
      },

      removeBookmark: (id) => {
        const { bookmarks } = get();
        set({ bookmarks: bookmarks.filter((b) => b.id !== id) });
      },

      // Statistics
      updateStatistics: (stats) =>
        set((state) => ({
          statistics: { ...state.statistics, ...stats },
        })),

      resetStatistics: () => set({ statistics: DEFAULT_STATISTICS }),

      // UI
      toggleSettings: () => set((state) => ({ showSettings: !state.showSettings })),
      toggleHelp: () => set((state) => ({ showHelp: !state.showHelp })),
      toggleStatistics: () =>
        set((state) => ({ showStatistics: !state.showStatistics })),

      // Reset
      reset: () => set(initialState),
    }),
    {
      name: 'rsvp-reader-storage',
      partialize: (state) => ({
        visualSettings: state.visualSettings,
        readingSettings: state.readingSettings,
        bookmarks: state.bookmarks,
        statistics: state.statistics,
      }),
    }
  )
);
