import { useAppStore } from '../store/store';
import { useRSVP } from '../hooks/useRSVP';
import { splitWordAtORP } from '../utils/orp';

export function RSVPDisplay() {
  const { visualSettings, processedWords } = useAppStore();
  const { currentWord } = useRSVP();

  if (processedWords.length === 0) {
    return null;
  }

  const { before, orp, after } = splitWordAtORP(currentWord);

  const displayStyle = {
    fontFamily: visualSettings.fontFamily,
    fontSize: `${visualSettings.fontSize}px`,
    backgroundColor: visualSettings.backgroundColor,
    color: visualSettings.textColor,
    width: `${visualSettings.displayWidth}px`,
    height: `${visualSettings.displayHeight}px`,
  };

  return (
    <div className="flex justify-center items-center my-8">
      <div
        className="flex items-center justify-center rounded-lg shadow-2xl border-2 border-gray-300 relative overflow-hidden"
        style={displayStyle}
      >
        <div className="text-center select-none">
          <span className="rsvp-word inline-block">
            <span>{before}</span>
            <span
              className="orp-highlight font-bold"
              style={{ color: visualSettings.orpColor }}
            >
              {orp}
            </span>
            <span>{after}</span>
          </span>
        </div>

        {/* Focus guide lines */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 opacity-20"
            style={{ transform: 'translateX(-50%)' }}
          />
          <div
            className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300 opacity-20"
            style={{ transform: 'translateY(-50%)' }}
          />
        </div>
      </div>
    </div>
  );
}
