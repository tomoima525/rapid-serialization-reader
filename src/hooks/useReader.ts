import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import { parseText } from "../utils/textParser";
import { wpmToMs } from "../utils/orpCalculator";
import type { ReaderHook } from "../types";

const DEFAULT_SPEED = 300; // WPM

export function useReader(): ReaderHook {
  const [text, setTextState] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState(DEFAULT_SPEED);
  const intervalRef = useRef<number | null>(null);

  // Derive words and language from text using useMemo
  const { words, language } = useMemo(() => parseText(text), [text]);

  // Handle playback interval
  useEffect(() => {
    if (isPlaying && words.length > 0) {
      const interval = wpmToMs(speed);

      intervalRef.current = window.setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev >= words.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, interval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, speed, words.length]);

  const setText = useCallback((newText: string) => {
    setTextState(newText);
    setCurrentIndex(0);
    setIsPlaying(false);
  }, []);

  const play = useCallback(() => {
    if (words.length > 0 && currentIndex < words.length - 1) {
      setIsPlaying(true);
    } else if (currentIndex >= words.length - 1 && words.length > 0) {
      // Restart from beginning if at end
      setCurrentIndex(0);
      setIsPlaying(true);
    }
  }, [words.length, currentIndex]);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const nextWord = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, words.length - 1));
  }, [words.length]);

  const prevWord = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const restart = useCallback(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, []);

  const setSpeed = useCallback((newSpeed: number) => {
    setSpeedState(Math.max(100, Math.min(1500, newSpeed)));
  }, []);

  const goToWord = useCallback(
    (index: number) => {
      if (index >= 0 && index < words.length) {
        setCurrentIndex(index);
      }
    },
    [words.length]
  );

  return {
    text,
    words,
    currentIndex,
    language,
    isPlaying,
    speed,
    setText,
    play,
    pause,
    toggle,
    nextWord,
    prevWord,
    restart,
    setSpeed,
    goToWord,
  };
}
