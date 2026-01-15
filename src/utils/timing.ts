import type { ReadingSettings } from '../types';

/**
 * Calculate display time for a word based on WPM and word characteristics
 */
export function calculateDisplayTime(
  word: string,
  settings: ReadingSettings
): number {
  const { wpm, dynamicSpeedAdjustment, pauseMultiplier } = settings;

  // Base timing
  let msPerWord = 60000 / wpm;

  // Adjust for word length if dynamic adjustment is enabled
  if (dynamicSpeedAdjustment && word.length > 8) {
    msPerWord *= 1.2;
  }

  // Adjust for punctuation
  if (/[.!?]$/.test(word)) {
    msPerWord += pauseMultiplier.period;
  } else if (/[,;:]$/.test(word)) {
    msPerWord += pauseMultiplier.comma;
  }

  // Check for paragraph breaks (words with newlines)
  if (/\n/.test(word)) {
    msPerWord += pauseMultiplier.paragraph;
  }

  return msPerWord;
}

/**
 * Calculate total reading time for all words
 */
export function calculateTotalReadingTime(
  words: string[],
  settings: ReadingSettings
): number {
  return words.reduce(
    (total, word) => total + calculateDisplayTime(word, settings),
    0
  );
}

/**
 * Calculate remaining reading time from current position
 */
export function calculateRemainingTime(
  words: string[],
  currentIndex: number,
  settings: ReadingSettings
): number {
  const remainingWords = words.slice(currentIndex);
  return calculateTotalReadingTime(remainingWords, settings);
}

/**
 * Format time in milliseconds to readable format (MM:SS)
 */
export function formatTime(milliseconds: number): string {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}
