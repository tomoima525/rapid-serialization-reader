import { detectLanguage, type Language } from "./languageDetector";
import { tokenizeJapanese, splitLongTokens } from "./japaneseTokenizer";

/**
 * Parse English text into words
 */
function parseEnglishText(text: string): string[] {
  return text.split(/\s+/).filter((word) => word.length > 0);
}

/**
 * Parse Japanese text into chunks using morpheme-based tokenization
 */
function parseJapaneseText(text: string): string[] {
  const tokens = tokenizeJapanese(text);
  // Split long tokens for better RSVP display (max 6 chars)
  return splitLongTokens(tokens, 6);
}

/**
 * Parse text into words/chunks based on detected language
 */
export function parseText(text: string): { words: string[]; language: "en" | "cjk" } {
  if (!text.trim()) return { words: [], language: "en" };

  const language = detectLanguage(text);

  if (language === "japanese") {
    return { words: parseJapaneseText(text), language: "cjk" };
  }

  return { words: parseEnglishText(text), language: "en" };
}

/**
 * Get the detected language of the text
 */
export function getTextLanguage(text: string): Language {
  return detectLanguage(text);
}

export function countWords(text: string): number {
  return parseText(text).words.length;
}
