/**
 * Unified ORP (Optimal Recognition Point) calculator
 * Automatically selects appropriate algorithm based on text content
 */

import { isJapaneseWord } from "../languageDetector";
import { calculateEnglishORP } from "./englishORP";
import { calculateJapaneseORP } from "./japaneseORP";

/**
 * Calculate the Optimal Recognition Point (ORP) index for a word/chunk.
 * Automatically detects if the word is Japanese or English and applies
 * the appropriate algorithm.
 */
export function calculateORP(word: string): number {
  if (isJapaneseWord(word)) {
    return calculateJapaneseORP(word);
  }
  return calculateEnglishORP(word);
}

// Re-export language-specific calculators for direct use if needed
export { calculateEnglishORP } from "./englishORP";
export { calculateJapaneseORP } from "./japaneseORP";
