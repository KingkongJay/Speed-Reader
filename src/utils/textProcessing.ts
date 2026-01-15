import type { PreprocessOptions } from '../types';
import { STOPWORDS } from '../types';

/**
 * Clean and normalize text
 */
export function cleanText(text: string): string {
  // Remove extra whitespace
  let cleaned = text.replace(/\s+/g, ' ').trim();
  return cleaned;
}

/**
 * Preprocess text based on options
 */
export function preprocessText(
  text: string,
  options: PreprocessOptions
): string[] {
  let processed = text;

  // Normalize whitespace
  if (options.normalizeWhitespace) {
    processed = processed.replace(/\s+/g, ' ').trim();
  }

  // Remove numbers
  if (options.removeNumbers) {
    processed = processed.replace(/\d+/g, '');
  }

  // Remove special characters (keep basic punctuation)
  if (options.removeSpecialChars) {
    processed = processed.replace(/[^\w\s.,;:!?'-]/g, '');
  }

  // Split into words while preserving punctuation
  let words = processed.split(/\s+/).filter((word) => word.length > 0);

  // Filter stopwords if enabled
  if (options.skipStopwords) {
    words = words.filter((word) => {
      const cleanWord = word.toLowerCase().replace(/[.,;:!?'-]/g, '');
      return !STOPWORDS.includes(cleanWord);
    });
  }

  return words;
}

/**
 * Split text into chunks of specified size
 */
export function chunkWords(words: string[], chunkSize: number): string[] {
  if (chunkSize === 1) return words;

  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    const chunk = words.slice(i, i + chunkSize).join(' ');
    chunks.push(chunk);
  }
  return chunks;
}

/**
 * Extract text statistics
 */
export function getTextStatistics(text: string): {
  wordCount: number;
  charCount: number;
  sentenceCount: number;
  paragraphCount: number;
} {
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const paragraphs = text.split(/\n\n+/).filter((p) => p.trim().length > 0);

  return {
    wordCount: words.length,
    charCount: text.length,
    sentenceCount: sentences.length,
    paragraphCount: paragraphs.length,
  };
}
