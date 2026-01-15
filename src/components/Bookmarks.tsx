import { useState } from 'react';
import { useAppStore } from '../store/store';

export function Bookmarks() {
  const {
    bookmarks,
    addBookmark,
    removeBookmark,
    setCurrentWordIndex,
  } = useAppStore();

  const [showBookmarks, setShowBookmarks] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [showAddNote, setShowAddNote] = useState(false);

  const handleAddBookmark = () => {
    if (newNote.trim()) {
      addBookmark(newNote);
      setNewNote('');
      setShowAddNote(false);
    }
  };

  const handleGoToBookmark = (position: number) => {
    setCurrentWordIndex(position);
    setShowBookmarks(false);
  };

  return (
    <>
      {/* Bookmark Button */}
      <button
        onClick={() => setShowBookmarks(!showBookmarks)}
        className="fixed bottom-4 left-4 bg-purple-500 text-white p-3 rounded-full shadow-lg hover:bg-purple-600 transition-all z-40"
        title="Bookmarks"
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
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          />
        </svg>
        {bookmarks.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {bookmarks.length}
          </span>
        )}
      </button>

      {/* Bookmarks Panel */}
      {showBookmarks && (
        <div className="fixed bottom-20 left-4 bg-white rounded-lg shadow-2xl w-80 max-h-96 overflow-hidden z-50">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Bookmarks</h3>
            <button
              onClick={() => setShowBookmarks(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Add Bookmark Button */}
          {!showAddNote && (
            <div className="p-3 border-b border-gray-200">
              <button
                onClick={() => setShowAddNote(true)}
                className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600"
              >
                + Add Bookmark at Current Position
              </button>
            </div>
          )}

          {/* Add Note Form */}
          {showAddNote && (
            <div className="p-3 border-b border-gray-200 space-y-2">
              <input
                type="text"
                placeholder="Add a note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddBookmark()}
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                autoFocus
              />
              <div className="flex space-x-2">
                <button
                  onClick={handleAddBookmark}
                  className="flex-1 bg-purple-500 text-white py-1 rounded hover:bg-purple-600 text-sm"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setShowAddNote(false);
                    setNewNote('');
                  }}
                  className="flex-1 bg-gray-200 text-gray-700 py-1 rounded hover:bg-gray-300 text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Bookmarks List */}
          <div className="overflow-y-auto max-h-64">
            {bookmarks.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                No bookmarks yet
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {bookmarks.map((bookmark) => (
                  <div
                    key={bookmark.id}
                    className="p-3 hover:bg-gray-50 cursor-pointer group"
                  >
                    <div className="flex justify-between items-start">
                      <div
                        className="flex-1"
                        onClick={() => handleGoToBookmark(bookmark.position)}
                      >
                        <div className="text-sm font-medium text-gray-800">
                          {bookmark.note}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          Position: Word {bookmark.position + 1}
                        </div>
                        <div className="text-xs text-gray-400">
                          {new Date(bookmark.timestamp).toLocaleString()}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeBookmark(bookmark.id);
                        }}
                        className="text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity ml-2"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
