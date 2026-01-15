import { useEffect, useRef, useCallback } from 'react';
import { useAppStore } from '../store/store';
import { calculateDisplayTime } from '../utils/timing';

/**
 * Custom hook for managing RSVP playback
 */
export function useRSVP() {
  const {
    isPlaying,
    processedWords,
    currentWordIndex,
    readingSettings,
    nextWord,
    setIsPlaying,
    updateStatistics,
    statistics,
  } = useAppStore();

  const animationFrameRef = useRef<number | undefined>(undefined);
  const lastTimeRef = useRef<number>(0);
  const sessionStartRef = useRef<number>(0);
  const wordsReadInSessionRef = useRef<number>(0);

  const tick = useCallback(
    (currentTime: number) => {
      if (!isPlaying || processedWords.length === 0) return;

      const currentWord = processedWords[currentWordIndex];
      if (!currentWord) {
        setIsPlaying(false);
        return;
      }

      const displayTime = calculateDisplayTime(currentWord, readingSettings);

      if (lastTimeRef.current === 0) {
        lastTimeRef.current = currentTime;
      }

      const elapsed = currentTime - lastTimeRef.current;

      if (elapsed >= displayTime) {
        nextWord();
        lastTimeRef.current = currentTime;
        wordsReadInSessionRef.current += 1;

        // Update statistics
        const completionPercentage =
          (currentWordIndex / processedWords.length) * 100;
        const timeSpentReading = currentTime - sessionStartRef.current;
        const actualWPM = timeSpentReading > 0
          ? (wordsReadInSessionRef.current / timeSpentReading) * 60000
          : 0;

        updateStatistics({
          totalWordsRead: statistics.totalWordsRead + 1,
          currentWPM: Math.round(actualWPM),
          targetWPM: readingSettings.wpm,
          timeSpentReading: statistics.timeSpentReading + displayTime,
          completionPercentage: Math.round(completionPercentage),
        });
      }

      animationFrameRef.current = requestAnimationFrame(tick);
    },
    [
      isPlaying,
      processedWords,
      currentWordIndex,
      readingSettings,
      nextWord,
      setIsPlaying,
      updateStatistics,
      statistics,
    ]
  );

  useEffect(() => {
    if (isPlaying) {
      if (sessionStartRef.current === 0) {
        sessionStartRef.current = performance.now();
        wordsReadInSessionRef.current = 0;
      }
      lastTimeRef.current = 0;
      animationFrameRef.current = requestAnimationFrame(tick);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      lastTimeRef.current = 0;
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, tick]);

  // Reset session start when restarting
  useEffect(() => {
    if (currentWordIndex === 0 && !isPlaying) {
      sessionStartRef.current = 0;
      wordsReadInSessionRef.current = 0;
    }
  }, [currentWordIndex, isPlaying]);

  return {
    isPlaying,
    currentWord: processedWords[currentWordIndex] || '',
    currentWordIndex,
    totalWords: processedWords.length,
    progress: processedWords.length > 0
      ? (currentWordIndex / processedWords.length) * 100
      : 0,
  };
}
