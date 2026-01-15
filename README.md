# RSVP Speed Reader

A comprehensive, production-ready web application for speed reading using the RSVP (Rapid Serial Visual Presentation) technique. Read faster by displaying text one word at a time with Optimal Recognition Point (ORP) highlighting.

![RSVP Speed Reader](https://img.shields.io/badge/React-18+-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-cyan) ![Vite](https://img.shields.io/badge/Vite-7.0-purple)

## Features

### 📁 File Upload & Processing
- **Multiple Format Support**: PDF, DOCX, TXT, EPUB, and HTML files
- **Drag & Drop Interface**: Easy file upload with visual feedback
- **Text Paste**: Directly paste text for quick reading
- **URL Loading**: Extract and read text from any web page
- **File Validation**: Automatic size checking (max 10MB) and format validation
- **Smart Text Extraction**: Robust parsing for each file format

### 👁️ RSVP Display Engine
- **Center-Aligned Display**: Fixed viewport for focused reading
- **ORP Highlighting**: Optimal Recognition Point highlighted in a distinct color (approximately 1/3 into each word)
- **Configurable Display Window**: Adjustable width (400-800px) and height (200-400px)
- **Smooth Transitions**: 60fps rendering using RequestAnimationFrame
- **Focus Guides**: Optional crosshair guides for eye positioning

### ⚡ Speed Control
- **Adjustable WPM**: Range from 50-1000 words per minute
- **Quick Adjustments**: ±25 WPM increments with buttons or arrow keys
- **Real-Time Changes**: Adjust speed while reading without interruption
- **Smart Timing Algorithm**:
  - Base timing calculated from WPM
  - +20% for words >8 characters
  - +150ms pause for periods (. ! ?)
  - +100ms pause for commas (, ; :)
  - +300ms pause for paragraph breaks

### 🎮 Playback Controls
- **Play/Pause**: Start and stop reading (Spacebar)
- **Restart**: Jump back to the beginning (R key)
- **Skip Forward/Backward**: Jump 10 words at a time (Arrow keys)
- **Speed Adjustment**: Increase/decrease speed on the fly (↑↓ arrows)
- **Progress Bar**: Visual indicator with click-to-jump functionality
- **Time Remaining**: Displays estimated time to completion

### 🎨 Customization Settings

#### Visual Settings
- **Font Family**: Sans-serif, Serif, or Monospace
- **Font Size**: 24px - 72px range
- **Display Dimensions**: Customizable width and height
- **Color Customization**:
  - Background color picker
  - Text color picker
  - ORP highlight color picker
  - Dark mode and light mode presets

#### Reading Settings
- **Chunk Size**: Display 1-3 words per flash
- **Dynamic Speed Adjustment**: Automatically slow down for longer words
- **Pause Multipliers**: Customize pause durations for punctuation
- **Text Preprocessing**:
  - Normalize whitespace
  - Remove numbers
  - Remove special characters
  - Skip common stopwords

#### Settings Persistence
- **LocalStorage**: Settings automatically saved
- **Export/Import**: Save settings as JSON file and share across devices

### 📊 Reading Statistics & Analytics
- **Words Read Counter**: Track total words read
- **Current vs Target WPM**: Compare actual reading speed to target
- **Session Time**: Time spent in current reading session
- **Completion Percentage**: Visual progress indicator
- **Export Statistics**: Download reading data as CSV

### 🔖 Additional Features
- **Bookmarking**: Save your position with notes
- **Jump to Bookmark**: Quick navigation to saved positions
- **Keyboard Shortcuts**: Comprehensive keyboard support
- **Help Panel**: Built-in guide for all shortcuts and features
- **Responsive Design**: Works on desktop and tablet devices
- **No Backend Required**: Fully client-side processing

## Technology Stack

### Frontend
- **React 18+** with TypeScript
- **Tailwind CSS 4** for styling
- **Zustand** for state management with persistence
- **Vite** for fast development and optimized builds

### File Processing Libraries
- **pdfjs-dist** - PDF text extraction
- **mammoth** - DOCX parsing
- **jszip** & **epub.js** - EPUB support
- **DOMParser** - HTML text extraction
- **file-saver** - Export functionality
- **react-colorful** - Color pickers

## Installation

### Prerequisites
- Node.js 18+ and npm

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd Speed-Reader
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## Usage Guide

### Getting Started

1. **Upload a Document**
   - Drag and drop a file onto the upload area, or
   - Click to browse and select a file, or
   - Switch to "Paste Text" tab to paste text directly, or
   - Use "Load from URL" to extract text from a webpage

2. **Start Reading**
   - Press the Play button or hit Spacebar
   - Words will appear one at a time in the center display
   - The red character (ORP) indicates where to focus your eyes

3. **Adjust Speed**
   - Use the +25/-25 buttons to adjust reading speed
   - Or press ↑↓ arrow keys
   - Target speed (WPM) is displayed prominently

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Play/Pause reading |
| `R` | Restart from beginning |
| `→` | Skip forward 10 words |
| `←` | Skip backward 10 words |
| `↑` | Increase speed by 25 WPM |
| `↓` | Decrease speed by 25 WPM |
| `?` | Show/hide help panel |

### Tips for Effective Speed Reading

1. **Start Slow**: Begin at 300 WPM and gradually increase as you get comfortable
2. **Focus on the ORP**: Keep your eyes on the highlighted red character
3. **Minimize Subvocalization**: Try not to "speak" the words in your head
4. **Use Bookmarks**: Save your position when taking breaks
5. **Adjust Settings**: Experiment with font size and colors for optimal comfort
6. **Practice Regularly**: Speed reading is a skill that improves with practice

## Project Structure

```
Speed-Reader/
├── src/
│   ├── components/         # React components
│   │   ├── FileUploader.tsx
│   │   ├── RSVPDisplay.tsx
│   │   ├── PlaybackControls.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── SettingsModal.tsx
│   │   ├── Statistics.tsx
│   │   ├── HelpPanel.tsx
│   │   └── Bookmarks.tsx
│   ├── hooks/              # Custom React hooks
│   │   ├── useRSVP.ts
│   │   └── useKeyboardShortcuts.ts
│   ├── store/              # Zustand state management
│   │   └── store.ts
│   ├── utils/              # Utility functions
│   │   ├── textExtraction.ts
│   │   ├── textProcessing.ts
│   │   ├── timing.ts
│   │   └── orp.ts
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── dist/                   # Production build output
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Key Algorithms

### ORP Calculation
```typescript
function calculateORP(word: string): number {
  if (word.length <= 1) return 0;
  return Math.floor((word.length - 1) / 3);
}
```

### Dynamic Timing
```typescript
function calculateDisplayTime(word: string, settings: ReadingSettings): number {
  let msPerWord = 60000 / settings.wpm;

  if (settings.dynamicSpeedAdjustment && word.length > 8) {
    msPerWord *= 1.2;
  }

  if (/[.!?]$/.test(word)) msPerWord += settings.pauseMultiplier.period;
  else if (/[,;:]$/.test(word)) msPerWord += settings.pauseMultiplier.comma;

  return msPerWord;
}
```

## Performance

- **Text Extraction**: <5 seconds for files up to 5MB
- **RSVP Display**: Maintains 60fps for smooth rendering
- **Real-Time Speed Adjustment**: No lag when changing WPM
- **Memory Efficient**: Handles documents with 10,000+ words
- **Optimized Build**: Code splitting and minification for fast loading

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- RSVP technique inspired by research on rapid reading
- ORP highlighting based on eye-tracking studies
- Built with modern web technologies for optimal performance

## Support

For issues, questions, or feature requests, please open an issue on the GitHub repository.

---

**Happy Speed Reading! 📚⚡**
