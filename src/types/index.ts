// Types and interfaces for the RSVP Speed Reader application

export type FileFormat = 'pdf' | 'docx' | 'txt' | 'epub' | 'html';

export interface PreprocessOptions {
  removeNumbers: boolean;
  skipStopwords: boolean;
  normalizeWhitespace: boolean;
  removeSpecialChars: boolean;
}

export interface VisualSettings {
  fontFamily: 'sans-serif' | 'serif' | 'monospace';
  fontSize: number; // 24-72px
  backgroundColor: string;
  textColor: string;
  orpColor: string;
  displayWidth: number; // 400-800px
  displayHeight: number; // 200-400px
}

export interface ReadingSettings {
  wpm: number; // 300-900
  chunkSize: number; // 1-3 words
  pauseMultiplier: {
    period: number;
    comma: number;
    paragraph: number;
  };
  dynamicSpeedAdjustment: boolean;
  preprocessOptions: PreprocessOptions;
}

export interface Bookmark {
  id: string;
  position: number;
  note: string;
  timestamp: number;
}

export interface ReadingSession {
  id: string;
  startTime: number;
  endTime?: number;
  wordsRead: number;
  averageWPM: number;
  textTitle: string;
}

export interface Statistics {
  totalWordsRead: number;
  currentWPM: number;
  targetWPM: number;
  timeSpentReading: number; // milliseconds
  completionPercentage: number;
  sessions: ReadingSession[];
}

export interface AppState {
  // Text content
  originalText: string;
  processedWords: string[];
  fileName: string;

  // Playback state
  isPlaying: boolean;
  currentWordIndex: number;

  // Settings
  visualSettings: VisualSettings;
  readingSettings: ReadingSettings;

  // Additional features
  bookmarks: Bookmark[];
  statistics: Statistics;

  // UI state
  showSettings: boolean;
  showHelp: boolean;
  showStatistics: boolean;
}

export const STOPWORDS = [
  'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
  'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
  'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
  'should', 'could', 'may', 'might', 'must', 'can'
];

export const DEFAULT_VISUAL_SETTINGS: VisualSettings = {
  fontFamily: 'sans-serif',
  fontSize: 48,
  backgroundColor: '#ffffff',
  textColor: '#1f2937',
  orpColor: '#ef4444',
  displayWidth: 600,
  displayHeight: 300,
};

export const DEFAULT_READING_SETTINGS: ReadingSettings = {
  wpm: 300,
  chunkSize: 1,
  pauseMultiplier: {
    period: 150,
    comma: 100,
    paragraph: 300,
  },
  dynamicSpeedAdjustment: true,
  preprocessOptions: {
    removeNumbers: false,
    skipStopwords: false,
    normalizeWhitespace: true,
    removeSpecialChars: false,
  },
};

export const DEFAULT_STATISTICS: Statistics = {
  totalWordsRead: 0,
  currentWPM: 0,
  targetWPM: 300,
  timeSpentReading: 0,
  completionPercentage: 0,
  sessions: [],
};
