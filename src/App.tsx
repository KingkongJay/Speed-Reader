import { useAppStore } from './store/store';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { FileUploader } from './components/FileUploader';
import { RSVPDisplay } from './components/RSVPDisplay';
import { PlaybackControls } from './components/PlaybackControls';
import { ProgressBar } from './components/ProgressBar';
import { SettingsModal } from './components/SettingsModal';
import { Statistics } from './components/Statistics';
import { HelpPanel } from './components/HelpPanel';
import { Bookmarks } from './components/Bookmarks';

function App() {
  const {
    processedWords,
    fileName,
    toggleSettings,
    toggleStatistics,
    showStatistics,
  } = useAppStore();

  // Initialize keyboard shortcuts
  useKeyboardShortcuts();

  const hasText = processedWords.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              RSVP Speed Reader
            </h1>
            {fileName && (
              <p className="text-sm text-gray-600 mt-1">
                Reading: {fileName}
              </p>
            )}
          </div>

          <div className="flex space-x-3">
            {hasText && (
              <>
                <button
                  onClick={toggleStatistics}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
                  title="View Statistics"
                >
                  <svg
                    className="w-5 h-5 inline-block mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  Stats
                </button>
                <button
                  onClick={toggleSettings}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                  title="Settings"
                >
                  <svg
                    className="w-5 h-5 inline-block mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Settings
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {!hasText ? (
          <div className="flex items-center justify-center min-h-[70vh]">
            <FileUploader />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Progress Bar */}
            <ProgressBar />

            {/* RSVP Display */}
            <RSVPDisplay />

            {/* Playback Controls */}
            <div className="flex justify-center">
              <PlaybackControls />
            </div>

            {/* Statistics Panel */}
            {showStatistics && (
              <div className="flex justify-center">
                <Statistics />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Modals and Floating Components */}
      <SettingsModal />
      <HelpPanel />
      <Bookmarks />

      {/* Footer */}
      <footer className="mt-12 pb-6 text-center text-sm text-gray-600">
        <p>
          Press <kbd className="px-2 py-1 bg-gray-200 rounded text-xs font-mono">?</kbd>{' '}
          for keyboard shortcuts
        </p>
      </footer>
    </div>
  );
}

export default App;
