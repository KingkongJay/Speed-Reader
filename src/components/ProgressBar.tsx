import { useAppStore } from '../store/store';
import { useRSVP } from '../hooks/useRSVP';
import { calculateRemainingTime, formatTime } from '../utils/timing';

export function ProgressBar() {
  const {
    processedWords,
    currentWordIndex,
    setCurrentWordIndex,
    readingSettings,
  } = useAppStore();

  const { progress } = useRSVP();

  if (processedWords.length === 0) {
    return null;
  }

  const remainingTime = calculateRemainingTime(
    processedWords,
    currentWordIndex,
    readingSettings
  );

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newIndex = Math.floor(percentage * processedWords.length);
    setCurrentWordIndex(newIndex);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Progress: {Math.round(progress)}%</span>
          <span>Time Remaining: {formatTime(remainingTime)}</span>
        </div>

        <div
          className="w-full h-4 bg-gray-200 rounded-full cursor-pointer overflow-hidden hover:h-5 transition-all"
          onClick={handleProgressClick}
        >
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between text-xs text-gray-500">
          <span>Start</span>
          <span>End</span>
        </div>
      </div>
    </div>
  );
}
