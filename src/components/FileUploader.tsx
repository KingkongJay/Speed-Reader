import { useState, useCallback } from 'react';
import { useAppStore } from '../store/store';
import {
  extractTextFromFile,
  validateFileSize,
  extractTextFromURL,
} from '../utils/textExtraction';
import { preprocessText } from '../utils/textProcessing';

export function FileUploader() {
  const { setOriginalText, setProcessedWords, readingSettings } = useAppStore();
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>('');
  const [pasteText, setPasteText] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [activeTab, setActiveTab] = useState<'upload' | 'paste' | 'url'>('upload');

  const processText = useCallback(
    (text: string, fileName: string) => {
      setOriginalText(text, fileName);
      const words = preprocessText(text, readingSettings.preprocessOptions);
      setProcessedWords(words);
    },
    [setOriginalText, setProcessedWords, readingSettings]
  );

  const handleFile = async (file: File) => {
    setError('');
    setIsProcessing(true);

    try {
      // Validate file size
      if (!validateFileSize(file, 10)) {
        throw new Error('File size exceeds 10MB limit');
      }

      // Extract text
      const text = await extractTextFromFile(file);

      if (!text || text.trim().length === 0) {
        throw new Error('No text could be extracted from the file');
      }

      processText(text, file.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process file');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handlePasteSubmit = () => {
    if (pasteText.trim()) {
      processText(pasteText, 'Pasted Text');
      setPasteText('');
      setError('');
    }
  };

  const handleURLSubmit = async () => {
    if (!urlInput.trim()) return;

    setError('');
    setIsProcessing(true);

    try {
      const text = await extractTextFromURL(urlInput);
      if (!text || text.trim().length === 0) {
        throw new Error('No text could be extracted from the URL');
      }
      processText(text, urlInput);
      setUrlInput('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch URL');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          RSVP Speed Reader
        </h2>
        <p className="text-gray-600">
          Upload a document, paste text, or load from a URL to begin speed reading
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-300 mb-4">
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === 'upload'
              ? 'border-b-2 border-blue-500 text-blue-600'
              : 'text-gray-600'
          }`}
          onClick={() => setActiveTab('upload')}
        >
          Upload File
        </button>
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === 'paste'
              ? 'border-b-2 border-blue-500 text-blue-600'
              : 'text-gray-600'
          }`}
          onClick={() => setActiveTab('paste')}
        >
          Paste Text
        </button>
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === 'url'
              ? 'border-b-2 border-blue-500 text-blue-600'
              : 'text-gray-600'
          }`}
          onClick={() => setActiveTab('url')}
        >
          Load from URL
        </button>
      </div>

      {/* Upload Tab */}
      {activeTab === 'upload' && (
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 bg-gray-50'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept=".pdf,.docx,.txt,.epub,.html,.htm"
            onChange={handleFileInput}
            disabled={isProcessing}
          />
          <label
            htmlFor="file-upload"
            className="cursor-pointer flex flex-col items-center"
          >
            <svg
              className="w-16 h-16 text-gray-400 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <span className="text-lg font-medium text-gray-700">
              {isProcessing ? 'Processing...' : 'Drop a file here or click to browse'}
            </span>
            <span className="text-sm text-gray-500 mt-2">
              Supported formats: PDF, DOCX, TXT, EPUB, HTML (max 10MB)
            </span>
          </label>
        </div>
      )}

      {/* Paste Tab */}
      {activeTab === 'paste' && (
        <div className="space-y-4">
          <textarea
            className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Paste your text here..."
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
          />
          <button
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors disabled:bg-gray-400"
            onClick={handlePasteSubmit}
            disabled={!pasteText.trim()}
          >
            Process Text
          </button>
        </div>
      )}

      {/* URL Tab */}
      {activeTab === 'url' && (
        <div className="space-y-4">
          <input
            type="url"
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter URL to extract text from..."
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
          />
          <button
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors disabled:bg-gray-400"
            onClick={handleURLSubmit}
            disabled={!urlInput.trim() || isProcessing}
          >
            {isProcessing ? 'Loading...' : 'Load from URL'}
          </button>
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}
    </div>
  );
}
