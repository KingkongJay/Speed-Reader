import { useAppStore } from '../store/store';
import { formatTime } from '../utils/timing';
import { saveAs } from 'file-saver';

export function Statistics() {
  const { showStatistics, statistics, processedWords } = useAppStore();

  if (!showStatistics) return null;

  const exportStatistics = () => {
    const data = [
      ['Metric', 'Value'],
      ['Total Words Read', statistics.totalWordsRead.toString()],
      ['Current WPM', statistics.currentWPM.toString()],
      ['Target WPM', statistics.targetWPM.toString()],
      ['Time Spent Reading', formatTime(statistics.timeSpentReading)],
      ['Completion Percentage', `${statistics.completionPercentage}%`],
    ];

    const csv = data.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    saveAs(blob, 'reading-statistics.csv');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800">Reading Statistics</h3>
        <button
          onClick={exportStatistics}
          className="text-blue-500 hover:text-blue-600 text-sm font-medium"
          title="Export as CSV"
        >
          Export
        </button>
      </div>

      <div className="space-y-4">
        {/* Total Words */}
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
          <span className="text-gray-700 font-medium">Total Words Read</span>
          <span className="text-2xl font-bold text-blue-600">
            {statistics.totalWordsRead}
          </span>
        </div>

        {/* Current WPM */}
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
          <span className="text-gray-700 font-medium">Current WPM</span>
          <span className="text-2xl font-bold text-green-600">
            {statistics.currentWPM}
          </span>
        </div>

        {/* Target WPM */}
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
          <span className="text-gray-700 font-medium">Target WPM</span>
          <span className="text-2xl font-bold text-purple-600">
            {statistics.targetWPM}
          </span>
        </div>

        {/* Time Spent */}
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
          <span className="text-gray-700 font-medium">Time Spent Reading</span>
          <span className="text-2xl font-bold text-orange-600">
            {formatTime(statistics.timeSpentReading)}
          </span>
        </div>

        {/* Completion */}
        <div className="p-3 bg-gray-50 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700 font-medium">Completion</span>
            <span className="text-lg font-bold text-gray-800">
              {statistics.completionPercentage}%
            </span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all"
              style={{ width: `${statistics.completionPercentage}%` }}
            />
          </div>
        </div>

        {/* Words in Document */}
        {processedWords.length > 0 && (
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700 font-medium">Words in Document</span>
            <span className="text-xl font-bold text-gray-800">
              {processedWords.length}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
