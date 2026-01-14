import { calculateORP } from "../utils/orpCalculator";

interface WordDisplayProps {
  word: string | null;
  showORP?: boolean;
  language?: "en" | "cjk";
}

export function WordDisplay({ word, showORP = true, language = "en" }: WordDisplayProps) {
  if (!word) {
    return (
      <div className="flex items-center justify-center h-48 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
        <p className="text-gray-400 text-lg">Enter text above to begin</p>
      </div>
    );
  }

  const orpIndex = calculateORP(word);

  // Split word into three parts: before ORP, ORP char, after ORP
  const beforeORP = word.slice(0, orpIndex);
  const orpChar = word[orpIndex];
  const afterORP = word.slice(orpIndex + 1);

  return (
    <div className="flex flex-col items-center justify-center h-48 bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
      {/* Word display container */}
      <div className="relative w-full h-20">
        {/* Vertical guide line at center */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-red-300 opacity-50 -translate-x-1/2" />

        {/* Word display - ORP character centered at guideline */}
        {showORP ? (
          <div className="absolute inset-0 flex items-center justify-center font-mono text-5xl md:text-6xl tracking-wide select-none">
            {/* Before ORP - positioned to end at center */}
            <span
              className="absolute text-gray-800"
              style={{ right: "50%", paddingRight: language === "en" ? "0.25em" : "0.5em" }}
            >
              {beforeORP}
            </span>
            {/* ORP character - centered with spacing */}
            <span className="text-red-600 font-bold">{orpChar}</span>
            {/* After ORP - positioned to start after center */}
            <span
              className="absolute text-gray-800"
              style={{ left: "50%", paddingLeft: language === "en" ? "0.25em" : "0.5em" }}
            >
              {afterORP}
            </span>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-5xl md:text-6xl tracking-wide select-none text-gray-800">
              {word}
            </span>
          </div>
        )}
      </div>

      {/* Small indicator below */}
      <div className="mt-4 text-xs text-gray-400">
        {showORP && <span>Focus on the highlighted letter</span>}
      </div>
    </div>
  );
}
