import { useCallback } from "react";
import { TextInput } from "./components/TextInput";
import { WordDisplay } from "./components/WordDisplay";
import { PlaybackControls } from "./components/PlaybackControls";
import { ProgressBar } from "./components/ProgressBar";
import { useReader } from "./hooks/useReader";
import { useKeyboardControls } from "./hooks/useKeyboardControls";

const SPEED_INCREMENT = 50;

function App() {
  const reader = useReader();

  const handleSpeedUp = useCallback(() => {
    reader.setSpeed(reader.speed + SPEED_INCREMENT);
  }, [reader]);

  const handleSpeedDown = useCallback(() => {
    reader.setSpeed(reader.speed - SPEED_INCREMENT);
  }, [reader]);

  // Set up keyboard controls
  useKeyboardControls({
    onToggle: reader.toggle,
    onNext: reader.nextWord,
    onPrev: reader.prevWord,
    onRestart: reader.restart,
    onSpeedUp: handleSpeedUp,
    onSpeedDown: handleSpeedDown,
    enabled: reader.words.length > 0,
  });

  const currentWord = reader.words[reader.currentIndex] ?? null;
  const canPlay = reader.words.length > 0;
  const language = reader.language;
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Rapid Serialization Reader</h1>
          <p className="mt-2 text-gray-600">Speed read any text at 300-1500 words per minute</p>
        </header>

        {/* Text Input */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <TextInput value={reader.text} onChange={reader.setText} disabled={reader.isPlaying} />
        </section>

        {/* Word Display */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <WordDisplay word={currentWord} showORP={true} language={language} />
        </section>

        {/* Progress */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <ProgressBar
            currentIndex={reader.currentIndex}
            totalWords={reader.words.length}
            speed={reader.speed}
          />
        </section>

        {/* Controls */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <PlaybackControls
            isPlaying={reader.isPlaying}
            speed={reader.speed}
            canPlay={canPlay}
            onToggle={reader.toggle}
            onPrev={reader.prevWord}
            onNext={reader.nextWord}
            onRestart={reader.restart}
            onSpeedChange={reader.setSpeed}
          />
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-500">
          <p>
            Tip: The <span className="text-red-600 font-bold">highlighted letter</span> is the
            Optimal Recognition Point (ORP) - focus here for faster reading.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
