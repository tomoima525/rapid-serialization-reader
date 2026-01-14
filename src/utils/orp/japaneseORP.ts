/**
 * Calculate the Optimal Recognition Point (ORP) index for Japanese text.
 * For Japanese, we use the center character since each character
 * (Hiragana, Katakana, Kanji) has similar visual weight and is read
 * more uniformly than English letters.
 */
export function calculateJapaneseORP(chunk: string): number {
  const length = chunk.length;

  if (length <= 1) return 0;
  if (length === 2) return 0;

  // Use center character for Japanese
  return Math.floor(length / 2);
}
