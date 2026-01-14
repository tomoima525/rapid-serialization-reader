import { estimateReadingTime, formatTime } from "../utils/orpCalculator";

interface ProgressBarProps {
  currentIndex: number;
  totalWords: number;
  speed: number;
}

export function ProgressBar({ currentIndex, totalWords, speed }: ProgressBarProps) {
  const progress = totalWords > 0 ? ((currentIndex + 1) / totalWords) * 100 : 0;
  const wordsRemaining = Math.max(0, totalWords - currentIndex - 1);
  const timeRemaining = estimateReadingTime(wordsRemaining, speed);

  return (
    <div className="w-full space-y-2">
      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-500 transition-all duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Stats */}
      <div className="flex justify-between text-sm text-gray-600">
        <span>
          Word {totalWords > 0 ? currentIndex + 1 : 0} of {totalWords}
        </span>
        <span>{totalWords > 0 ? `${formatTime(timeRemaining)} remaining` : "No text loaded"}</span>
      </div>
    </div>
  );
}
