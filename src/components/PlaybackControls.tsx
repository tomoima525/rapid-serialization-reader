interface PlaybackControlsProps {
  isPlaying: boolean;
  speed: number;
  canPlay: boolean;
  onToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRestart: () => void;
  onSpeedChange: (speed: number) => void;
}

export function PlaybackControls({
  isPlaying,
  speed,
  canPlay,
  onToggle,
  onPrev,
  onNext,
  onRestart,
  onSpeedChange,
}: PlaybackControlsProps) {
  return (
    <div className="w-full space-y-4">
      {/* Main controls */}
      <div className="flex items-center justify-center gap-2">
        {/* Restart */}
        <button
          type="button"
          onClick={onRestart}
          disabled={!canPlay}
          className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Restart"
          title="Restart (R)"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>

        {/* Previous */}
        <button
          type="button"
          onClick={onPrev}
          disabled={!canPlay}
          className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous word"
          title="Previous word (←)"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Play/Pause */}
        <button
          type="button"
          onClick={onToggle}
          disabled={!canPlay}
          className="p-4 rounded-full bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label={isPlaying ? "Pause" : "Play"}
          title={isPlaying ? "Pause (Space)" : "Play (Space)"}
        >
          {isPlaying ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Next */}
        <button
          type="button"
          onClick={onNext}
          disabled={!canPlay}
          className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Next word"
          title="Next word (→)"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Skip to end - hidden for now, replaced with speed display */}
        <div className="w-11" />
      </div>

      {/* Speed control */}
      <div className="flex items-center gap-4 px-4">
        <label
          htmlFor="speed-slider"
          className="text-sm font-medium text-gray-700 whitespace-nowrap"
        >
          Speed
        </label>
        <input
          id="speed-slider"
          type="range"
          min={100}
          max={1500}
          step={50}
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
          title="Adjust speed (↑/↓)"
        />
        <span className="text-sm font-mono text-gray-600 w-20 text-right">{speed} WPM</span>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="text-center text-xs text-gray-400">
        <span className="hidden md:inline">
          Space: Play/Pause · ←→: Navigate · ↑↓: Speed · R: Restart
        </span>
        <span className="md:hidden">Use keyboard for shortcuts</span>
      </div>
    </div>
  );
}
