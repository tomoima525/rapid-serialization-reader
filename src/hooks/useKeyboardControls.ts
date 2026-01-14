import { useEffect, useCallback } from "react";

interface KeyboardControlsProps {
  onToggle: () => void;
  onNext: () => void;
  onPrev: () => void;
  onRestart: () => void;
  onSpeedUp: () => void;
  onSpeedDown: () => void;
  enabled?: boolean;
}

export function useKeyboardControls({
  onToggle,
  onNext,
  onPrev,
  onRestart,
  onSpeedUp,
  onSpeedDown,
  enabled = true,
}: KeyboardControlsProps) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      // Ignore if user is typing in an input/textarea
      const target = event.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        return;
      }

      switch (event.code) {
        case "Space":
          event.preventDefault();
          onToggle();
          break;
        case "ArrowRight":
          event.preventDefault();
          onNext();
          break;
        case "ArrowLeft":
          event.preventDefault();
          onPrev();
          break;
        case "ArrowUp":
          event.preventDefault();
          onSpeedUp();
          break;
        case "ArrowDown":
          event.preventDefault();
          onSpeedDown();
          break;
        case "KeyR":
          event.preventDefault();
          onRestart();
          break;
      }
    },
    [enabled, onToggle, onNext, onPrev, onRestart, onSpeedUp, onSpeedDown]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}
