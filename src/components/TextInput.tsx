import { countWords } from "../utils/textParser";

const SAMPLE_TEXT = `Speed reading is a collection of methods aimed at increasing rates of reading without greatly reducing comprehension or retention. Methods include chunking and minimizing subvocalization. No absolute distinct boundary separates normal reading from speed reading. Instead, it can be thought of as a continuum of reading rates at different levels of comprehension, ranging from simple skimming to very rapid reading for information acquisition. Many speed reading claims are controversial, and some are considered pseudoscience.`;

interface TextInputProps {
  value: string;
  onChange: (text: string) => void;
  disabled?: boolean;
}

export function TextInput({ value, onChange, disabled }: TextInputProps) {
  const wordCount = countWords(value);
  const charCount = value.length;

  const handleClear = () => {
    onChange("");
  };

  const handleLoadSample = () => {
    onChange(SAMPLE_TEXT);
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor="text-input" className="text-sm font-medium text-gray-700">
          Paste your text here
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleLoadSample}
            className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
          >
            Load Sample
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={!value}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear
          </button>
        </div>
      </div>
      <textarea
        id="text-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="Paste or type your text here to start speed reading..."
        className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>{wordCount} words</span>
        <span>{charCount} characters</span>
      </div>
    </div>
  );
}
