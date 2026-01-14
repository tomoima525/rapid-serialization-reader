/**
 * Language detection utilities for determining text language
 */

export type Language = "japanese" | "english";

// Unicode ranges for Japanese characters
const HIRAGANA_RANGE = /[\u3040-\u309F]/;
const KATAKANA_RANGE = /[\u30A0-\u30FF]/;
const KANJI_RANGE = /[\u4E00-\u9FAF]/;
const JAPANESE_PUNCTUATION = /[\u3000-\u303F]/;

/**
 * Check if a character is Japanese
 */
export function isJapaneseChar(char: string): boolean {
  return (
    HIRAGANA_RANGE.test(char) ||
    KATAKANA_RANGE.test(char) ||
    KANJI_RANGE.test(char) ||
    JAPANESE_PUNCTUATION.test(char)
  );
}

/**
 * Count Japanese characters in a string
 */
export function countJapaneseChars(text: string): number {
  return Array.from(text).filter(isJapaneseChar).length;
}

/**
 * Detect the primary language of a text
 * Returns 'japanese' if more than 30% of non-whitespace characters are Japanese
 */
export function detectLanguage(text: string): Language {
  const nonWhitespace = text.replace(/\s/g, "");
  if (nonWhitespace.length === 0) return "english";

  const japaneseCount = countJapaneseChars(nonWhitespace);
  const japaneseRatio = japaneseCount / nonWhitespace.length;

  // If more than 30% of characters are Japanese, treat as Japanese text
  return japaneseRatio > 0.3 ? "japanese" : "english";
}

/**
 * Check if a word/chunk is primarily Japanese
 */
export function isJapaneseWord(word: string): boolean {
  const japaneseCount = countJapaneseChars(word);
  return japaneseCount > word.length / 2;
}
