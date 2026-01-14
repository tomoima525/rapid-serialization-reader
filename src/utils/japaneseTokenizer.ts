/**
 * Japanese text tokenizer for RSVP reading
 *
 * Segments Japanese text into meaningful chunks based on:
 * - Character type transitions (Kanji, Hiragana, Katakana)
 * - Common grammatical patterns
 * - Punctuation
 *
 * This is a simplified rule-based tokenizer optimized for reading,
 * not a full morphological analyzer.
 */

// Character type detection
const isHiragana = (char: string): boolean => /[\u3040-\u309F]/.test(char);
const isKatakana = (char: string): boolean => /[\u30A0-\u30FF]/.test(char);
const isKanji = (char: string): boolean => /[\u4E00-\u9FAF]/.test(char);
const isPunctuation = (char: string): boolean => /[\u3000-\u303F。、！？「」『』（）・]/.test(char);
const isWhitespace = (char: string): boolean => /\s/.test(char);
const isAscii = (char: string): boolean => char.charCodeAt(0) <= 127;

type CharType =
  | "hiragana"
  | "katakana"
  | "kanji"
  | "punctuation"
  | "whitespace"
  | "ascii"
  | "other";

function getCharType(char: string): CharType {
  if (isWhitespace(char)) return "whitespace";
  if (isPunctuation(char)) return "punctuation";
  if (isHiragana(char)) return "hiragana";
  if (isKatakana(char)) return "katakana";
  if (isKanji(char)) return "kanji";
  if (isAscii(char)) return "ascii";
  return "other";
}

// Common hiragana particles and endings that should attach to previous word
const PARTICLES = new Set([
  "は",
  "が",
  "を",
  "に",
  "へ",
  "で",
  "と",
  "の",
  "や",
  "か",
  "も",
  "ね",
  "よ",
  "わ",
  "な",
  "さ",
  "ぞ",
  "ぜ",
]);

// Common verb/adjective endings that should stay with the stem
const VERB_ENDINGS = new Set([
  "る",
  "た",
  "て",
  "だ",
  "ます",
  "ません",
  "ました",
  "ない",
  "なかった",
  "れる",
  "られる",
  "せる",
  "させる",
  "ている",
  "ていた",
  "てる",
  "てた",
  "く",
  "い",
  "かった",
  "くない",
  "ければ",
]);

/**
 * Tokenize Japanese text into meaningful chunks for RSVP display
 */
export function tokenizeJapanese(text: string): string[] {
  const chars = Array.from(text);
  const tokens: string[] = [];
  let currentToken = "";
  let prevType: CharType | null = null;

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    const charType = getCharType(char);

    // Skip whitespace but flush current token
    if (charType === "whitespace") {
      if (currentToken) {
        tokens.push(currentToken);
        currentToken = "";
      }
      prevType = null;
      continue;
    }

    // Punctuation is its own token (but may attach to previous)
    if (charType === "punctuation") {
      if (currentToken) {
        // Attach punctuation to previous token for natural reading
        currentToken += char;
        tokens.push(currentToken);
        currentToken = "";
      } else {
        tokens.push(char);
      }
      prevType = null;
      continue;
    }

    // Handle character type transitions
    if (prevType === null) {
      currentToken = char;
      prevType = charType;
      continue;
    }

    // Same type continues
    if (charType === prevType) {
      currentToken += char;
      continue;
    }

    // Hiragana after Kanji: could be verb ending or particle
    if (prevType === "kanji" && charType === "hiragana") {
      // Look ahead to see if this is a verb ending
      let hiraganaRun = char;
      let j = i + 1;
      while (j < chars.length && isHiragana(chars[j])) {
        hiraganaRun += chars[j];
        j++;
      }

      // Check if it's a known verb ending or short particle
      if (VERB_ENDINGS.has(hiraganaRun) || hiraganaRun.length <= 3) {
        // Keep with the kanji
        currentToken += char;
        prevType = charType;
        continue;
      }
    }

    // Katakana after Kanji or Hiragana: usually a new word
    if ((prevType === "kanji" || prevType === "hiragana") && charType === "katakana") {
      tokens.push(currentToken);
      currentToken = char;
      prevType = charType;
      continue;
    }

    // Kanji after Hiragana: usually start of new word
    if (prevType === "hiragana" && charType === "kanji") {
      // Check if current hiragana is a particle
      if (currentToken.length <= 2 && tokens.length > 0) {
        // Attach particle to previous token
        const lastToken = tokens.pop()!;
        tokens.push(lastToken + currentToken);
      } else {
        tokens.push(currentToken);
      }
      currentToken = char;
      prevType = charType;
      continue;
    }

    // ASCII (English words) get their own tokens
    if (charType === "ascii" || prevType === "ascii") {
      if (prevType !== "ascii") {
        tokens.push(currentToken);
        currentToken = char;
      } else if (charType !== "ascii") {
        tokens.push(currentToken);
        currentToken = char;
      } else {
        currentToken += char;
      }
      prevType = charType;
      continue;
    }

    // Default: start new token on type change
    tokens.push(currentToken);
    currentToken = char;
    prevType = charType;
  }

  // Don't forget the last token
  if (currentToken) {
    tokens.push(currentToken);
  }

  // Post-process: merge very short tokens with neighbors
  return mergeShortTokens(tokens);
}

/**
 * Merge very short tokens (1-2 chars) with neighbors for better reading flow
 */
function mergeShortTokens(tokens: string[]): string[] {
  if (tokens.length <= 1) return tokens;

  const result: string[] = [];
  let i = 0;

  while (i < tokens.length) {
    const current = tokens[i];

    // If this is a single hiragana particle and there's a previous token
    if (
      current.length === 1 &&
      isHiragana(current[0]) &&
      PARTICLES.has(current) &&
      result.length > 0
    ) {
      // Attach to previous token
      result[result.length - 1] += current;
      i++;
      continue;
    }

    // If this is a very short token (1 char) and there's a next token, merge
    if (current.length === 1 && i + 1 < tokens.length && !isPunctuation(current[0])) {
      const next = tokens[i + 1];
      result.push(current + next);
      i += 2;
      continue;
    }

    result.push(current);
    i++;
  }

  return result;
}

/**
 * Split long tokens into smaller chunks for better RSVP display
 * Target chunk size: 2-6 characters
 */
export function splitLongTokens(tokens: string[], maxLength: number = 6): string[] {
  const result: string[] = [];

  for (const token of tokens) {
    if (token.length <= maxLength) {
      result.push(token);
    } else {
      // Split at natural points if possible
      let remaining = token;
      while (remaining.length > maxLength) {
        // Try to find a good split point
        let splitAt = maxLength;

        // Prefer splitting after kanji before hiragana
        for (let i = maxLength - 1; i >= maxLength - 3 && i > 0; i--) {
          if (isKanji(remaining[i - 1]) && isHiragana(remaining[i])) {
            splitAt = i;
            break;
          }
        }

        result.push(remaining.slice(0, splitAt));
        remaining = remaining.slice(splitAt);
      }
      if (remaining) {
        result.push(remaining);
      }
    }
  }

  return result;
}
