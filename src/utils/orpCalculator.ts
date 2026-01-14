/**
 * ORP Calculator - Re-exports from modular ORP system
 * @see ./orp/index.ts for the main implementation
 */
export { calculateORP, calculateEnglishORP, calculateJapaneseORP } from "./orp";

/**
 * Convert words per minute to milliseconds per word
 */
export function wpmToMs(wpm: number): number {
  return Math.round(60000 / wpm);
}

/**
 * Calculate estimated reading time in seconds
 */
export function estimateReadingTime(wordCount: number, wpm: number): number {
  if (wordCount === 0 || wpm === 0) return 0;
  return Math.ceil((wordCount / wpm) * 60);
}

/**
 * Format seconds into human readable time (e.g., "1m 30s")
 */
export function formatTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (remainingSeconds === 0) return `${minutes}m`;
  return `${minutes}m ${remainingSeconds}s`;
}
