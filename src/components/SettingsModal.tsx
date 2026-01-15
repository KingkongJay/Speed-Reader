import { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { useAppStore } from '../store/store';
import {
  DEFAULT_VISUAL_SETTINGS,
  DEFAULT_READING_SETTINGS,
} from '../types';

export function SettingsModal() {
  const {
    showSettings,
    toggleSettings,
    visualSettings,
    readingSettings,
    setVisualSettings,
    setReadingSettings,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'visual' | 'reading' | 'advanced'>(
    'visual'
  );
  const [showColorPicker, setShowColorPicker] = useState<string | null>(null);

  if (!showSettings) return null;

  const handleReset = () => {
    setVisualSettings(DEFAULT_VISUAL_SETTINGS);
    setReadingSettings(DEFAULT_READING_SETTINGS);
  };

  const exportSettings = () => {
    const settings = {
      visual: visualSettings,
      reading: readingSettings,
    };
    const blob = new Blob([JSON.stringify(settings, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rsvp-settings.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importSettings = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const settings = JSON.parse(event.target?.result as string);
          if (settings.visual) setVisualSettings(settings.visual);
          if (settings.reading) setReadingSettings(settings.reading);
        } catch (error) {
          alert('Invalid settings file');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">Settings</h2>
          <button
            onClick={toggleSettings}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            className={`flex-1 py-3 font-medium ${
              activeTab === 'visual'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-600'
            }`}
            onClick={() => setActiveTab('visual')}
          >
            Visual
          </button>
          <button
            className={`flex-1 py-3 font-medium ${
              activeTab === 'reading'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-600'
            }`}
            onClick={() => setActiveTab('reading')}
          >
            Reading
          </button>
          <button
            className={`flex-1 py-3 font-medium ${
              activeTab === 'advanced'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-600'
            }`}
            onClick={() => setActiveTab('advanced')}
          >
            Advanced
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {/* Visual Tab */}
          {activeTab === 'visual' && (
            <div className="space-y-6">
              {/* Font Family */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Font Family
                </label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={visualSettings.fontFamily}
                  onChange={(e) =>
                    setVisualSettings({
                      fontFamily: e.target.value as any,
                    })
                  }
                >
                  <option value="sans-serif">Sans-serif</option>
                  <option value="serif">Serif</option>
                  <option value="monospace">Monospace</option>
                </select>
              </div>

              {/* Font Size */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Font Size: {visualSettings.fontSize}px
                </label>
                <input
                  type="range"
                  min="24"
                  max="72"
                  value={visualSettings.fontSize}
                  onChange={(e) =>
                    setVisualSettings({ fontSize: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </div>

              {/* Display Width */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Display Width: {visualSettings.displayWidth}px
                </label>
                <input
                  type="range"
                  min="400"
                  max="800"
                  value={visualSettings.displayWidth}
                  onChange={(e) =>
                    setVisualSettings({ displayWidth: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </div>

              {/* Display Height */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Display Height: {visualSettings.displayHeight}px
                </label>
                <input
                  type="range"
                  min="200"
                  max="400"
                  value={visualSettings.displayHeight}
                  onChange={(e) =>
                    setVisualSettings({ displayHeight: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </div>

              {/* Colors */}
              <div className="space-y-4">
                {/* Background Color */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Background Color
                  </label>
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-12 h-12 rounded border-2 border-gray-300 cursor-pointer"
                      style={{ backgroundColor: visualSettings.backgroundColor }}
                      onClick={() => setShowColorPicker('background')}
                    />
                    <input
                      type="text"
                      value={visualSettings.backgroundColor}
                      onChange={(e) =>
                        setVisualSettings({ backgroundColor: e.target.value })
                      }
                      className="flex-1 p-2 border border-gray-300 rounded"
                    />
                  </div>
                  {showColorPicker === 'background' && (
                    <div className="mt-2">
                      <HexColorPicker
                        color={visualSettings.backgroundColor}
                        onChange={(color) =>
                          setVisualSettings({ backgroundColor: color })
                        }
                      />
                      <button
                        className="mt-2 px-3 py-1 bg-gray-200 rounded text-sm"
                        onClick={() => setShowColorPicker(null)}
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>

                {/* Text Color */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Text Color
                  </label>
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-12 h-12 rounded border-2 border-gray-300 cursor-pointer"
                      style={{ backgroundColor: visualSettings.textColor }}
                      onClick={() => setShowColorPicker('text')}
                    />
                    <input
                      type="text"
                      value={visualSettings.textColor}
                      onChange={(e) =>
                        setVisualSettings({ textColor: e.target.value })
                      }
                      className="flex-1 p-2 border border-gray-300 rounded"
                    />
                  </div>
                  {showColorPicker === 'text' && (
                    <div className="mt-2">
                      <HexColorPicker
                        color={visualSettings.textColor}
                        onChange={(color) => setVisualSettings({ textColor: color })}
                      />
                      <button
                        className="mt-2 px-3 py-1 bg-gray-200 rounded text-sm"
                        onClick={() => setShowColorPicker(null)}
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>

                {/* ORP Color */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ORP Highlight Color
                  </label>
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-12 h-12 rounded border-2 border-gray-300 cursor-pointer"
                      style={{ backgroundColor: visualSettings.orpColor }}
                      onClick={() => setShowColorPicker('orp')}
                    />
                    <input
                      type="text"
                      value={visualSettings.orpColor}
                      onChange={(e) =>
                        setVisualSettings({ orpColor: e.target.value })
                      }
                      className="flex-1 p-2 border border-gray-300 rounded"
                    />
                  </div>
                  {showColorPicker === 'orp' && (
                    <div className="mt-2">
                      <HexColorPicker
                        color={visualSettings.orpColor}
                        onChange={(color) => setVisualSettings({ orpColor: color })}
                      />
                      <button
                        className="mt-2 px-3 py-1 bg-gray-200 rounded text-sm"
                        onClick={() => setShowColorPicker(null)}
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Reading Tab */}
          {activeTab === 'reading' && (
            <div className="space-y-6">
              {/* WPM */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Default WPM: {readingSettings.wpm}
                </label>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="25"
                  value={readingSettings.wpm}
                  onChange={(e) =>
                    setReadingSettings({ wpm: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </div>

              {/* Chunk Size */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Words per Flash: {readingSettings.chunkSize}
                </label>
                <input
                  type="range"
                  min="1"
                  max="3"
                  value={readingSettings.chunkSize}
                  onChange={(e) =>
                    setReadingSettings({ chunkSize: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </div>

              {/* Dynamic Speed Adjustment */}
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Dynamic Speed Adjustment
                </label>
                <input
                  type="checkbox"
                  checked={readingSettings.dynamicSpeedAdjustment}
                  onChange={(e) =>
                    setReadingSettings({
                      dynamicSpeedAdjustment: e.target.checked,
                    })
                  }
                  className="w-5 h-5"
                />
              </div>

              {/* Pause Multipliers */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Pause Duration (ms)
                </label>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-600">
                      Period (. ! ?): {readingSettings.pauseMultiplier.period}ms
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      step="50"
                      value={readingSettings.pauseMultiplier.period}
                      onChange={(e) =>
                        setReadingSettings({
                          pauseMultiplier: {
                            ...readingSettings.pauseMultiplier,
                            period: Number(e.target.value),
                          },
                        })
                      }
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600">
                      Comma (, ; :): {readingSettings.pauseMultiplier.comma}ms
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="300"
                      step="50"
                      value={readingSettings.pauseMultiplier.comma}
                      onChange={(e) =>
                        setReadingSettings({
                          pauseMultiplier: {
                            ...readingSettings.pauseMultiplier,
                            comma: Number(e.target.value),
                          },
                        })
                      }
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600">
                      Paragraph: {readingSettings.pauseMultiplier.paragraph}ms
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="100"
                      value={readingSettings.pauseMultiplier.paragraph}
                      onChange={(e) =>
                        setReadingSettings({
                          pauseMultiplier: {
                            ...readingSettings.pauseMultiplier,
                            paragraph: Number(e.target.value),
                          },
                        })
                      }
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Advanced Tab */}
          {activeTab === 'advanced' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium text-gray-800">
                  Text Preprocessing Options
                </h3>

                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-700">
                    Normalize Whitespace
                  </label>
                  <input
                    type="checkbox"
                    checked={readingSettings.preprocessOptions.normalizeWhitespace}
                    onChange={(e) =>
                      setReadingSettings({
                        preprocessOptions: {
                          ...readingSettings.preprocessOptions,
                          normalizeWhitespace: e.target.checked,
                        },
                      })
                    }
                    className="w-5 h-5"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-700">Remove Numbers</label>
                  <input
                    type="checkbox"
                    checked={readingSettings.preprocessOptions.removeNumbers}
                    onChange={(e) =>
                      setReadingSettings({
                        preprocessOptions: {
                          ...readingSettings.preprocessOptions,
                          removeNumbers: e.target.checked,
                        },
                      })
                    }
                    className="w-5 h-5"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-700">
                    Remove Special Characters
                  </label>
                  <input
                    type="checkbox"
                    checked={readingSettings.preprocessOptions.removeSpecialChars}
                    onChange={(e) =>
                      setReadingSettings({
                        preprocessOptions: {
                          ...readingSettings.preprocessOptions,
                          removeSpecialChars: e.target.checked,
                        },
                      })
                    }
                    className="w-5 h-5"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-700">Skip Stopwords</label>
                  <input
                    type="checkbox"
                    checked={readingSettings.preprocessOptions.skipStopwords}
                    onChange={(e) =>
                      setReadingSettings({
                        preprocessOptions: {
                          ...readingSettings.preprocessOptions,
                          skipStopwords: e.target.checked,
                        },
                      })
                    }
                    className="w-5 h-5"
                  />
                </div>
              </div>

              {/* Import/Export */}
              <div className="space-y-4 pt-4 border-t border-gray-200">
                <h3 className="font-medium text-gray-800">
                  Import/Export Settings
                </h3>

                <button
                  onClick={exportSettings}
                  className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                >
                  Export Settings
                </button>

                <label className="block w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 text-center cursor-pointer">
                  Import Settings
                  <input
                    type="file"
                    accept=".json"
                    onChange={importSettings}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between p-6 border-t border-gray-200">
          <button
            onClick={handleReset}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100"
          >
            Reset to Defaults
          </button>
          <button
            onClick={toggleSettings}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
