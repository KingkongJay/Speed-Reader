import { useAppStore } from '../store/store';
import { useRSVP } from '../hooks/useRSVP';

export function PlaybackControls() {
  const {
    isPlaying,
    setIsPlaying,
    restart,
    skipWords,
    readingSettings,
    adjustWPM,
    processedWords,
  } = useAppStore();

  const { currentWordIndex, totalWords } = useRSVP();

  if (processedWords.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col items-center space-y-4 bg-white p-6 rounded-lg shadow-lg">
      {/* Main controls */}
      <div className="flex items-center space-x-4">
        <button
          className="control-button bg-gray-200 hover:bg-gray-300 text-gray-700 p-3 rounded-full"
          onClick={() => skipWords(-10)}
          title="Skip backward 10 words (←)"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z"
            />
          </svg>
        </button>

        <button
          className="control-button bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full"
          onClick={() => setIsPlaying(!isPlaying)}
          title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
        >
          {isPlaying ? (
            <svg
              className="w-8 h-8"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg
              className="w-8 h-8"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <button
          className="control-button bg-gray-200 hover:bg-gray-300 text-gray-700 p-3 rounded-full"
          onClick={() => skipWords(10)}
          title="Skip forward 10 words (→)"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z"
            />
          </svg>
        </button>

        <button
          className="control-button bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2"
          onClick={restart}
          title="Restart (R)"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
      </div>

      {/* WPM controls */}
      <div className="flex items-center space-x-4">
        <button
          className="control-button bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-2 text-sm"
          onClick={() => adjustWPM(-25)}
          title="Decrease speed (↓)"
        >
          -25
        </button>

        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">
            {readingSettings.wpm}
          </div>
          <div className="text-sm text-gray-600">WPM</div>
        </div>

        <button
          className="control-button bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-2 text-sm"
          onClick={() => adjustWPM(25)}
          title="Increase speed (↑)"
        >
          +25
        </button>
      </div>

      {/* Word counter */}
      <div className="text-sm text-gray-600">
        Word {currentWordIndex + 1} of {totalWords}
      </div>
    </div>
  );
}
