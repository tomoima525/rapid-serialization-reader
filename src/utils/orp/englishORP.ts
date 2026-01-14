/**
 * Calculate the Optimal Recognition Point (ORP) index for English words.
 * The ORP is the character position where the eye should focus for
 * optimal reading speed. This is typically around 30-40% from the start.
 */
export function calculateEnglishORP(word: string): number {
  const length = word.length;

  if (length <= 1) return 0;
  if (length === 2) return 0;
  if (length === 3) return 1;
  if (length <= 5) return Math.floor(length / 2) - 1;
  if (length <= 9) return Math.floor(length / 2);

  return Math.floor(length * 0.35);
}
