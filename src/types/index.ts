export interface ReaderState {
  text: string;
  words: string[];
  currentIndex: number;
  isPlaying: boolean;
  language: "en" | "cjk";
  speed: number; // WPM
}

export interface ReaderActions {
  setText: (text: string) => void;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  nextWord: () => void;
  prevWord: () => void;
  restart: () => void;
  setSpeed: (speed: number) => void;
  goToWord: (index: number) => void;
}

export type ReaderHook = ReaderState & ReaderActions;
