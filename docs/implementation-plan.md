# Rapid Serialization App - Implementation Plan

## Overview

A React-based RSVP (Rapid Serial Visual Presentation) speed reading application that displays text one word at a time in a fixed location, enabling reading speeds of 300-1500+ words per minute.

## Tech Stack

- **Framework**: React 18+ with Vite
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **State Management**: React hooks (useState, useReducer, useCallback)

## Core Features

### 1. Text Input Section
- Large textarea for pasting/typing text
- Character and word count display
- Clear button to reset input
- Sample text button for demo purposes

### 2. Word Display Area
- Fixed central display position
- Large, readable font
- **Focus Point Marker (ORP)**: Highlights the Optimal Recognition Point in each word
  - Typically 30-40% from the start of the word
  - Displayed with a different color/style to guide eye fixation

### 3. Playback Controls
- **Play/Pause button**: Toggle reading state
- **Speed slider**: Adjustable from 100-1500 WPM (default: 300)
- **Previous/Next buttons**: Navigate word by word
- **Restart button**: Return to beginning
- **Keyboard shortcuts**:
  - `Space`: Play/Pause
  - `Left Arrow`: Previous word
  - `Right Arrow`: Next word
  - `R`: Restart
  - `Up Arrow`: Increase speed
  - `Down Arrow`: Decrease speed

### 4. Progress Indicator
- Progress bar showing current position
- Current word number / Total words
- Estimated time remaining based on current speed

## Component Architecture

```
src/
├── components/
│   ├── TextInput.tsx        # Text input area with controls
│   ├── WordDisplay.tsx      # Main display with ORP highlighting
│   ├── PlaybackControls.tsx # All playback buttons and slider
│   ├── ProgressBar.tsx      # Reading progress visualization
│   └── KeyboardShortcuts.tsx # Keyboard event handler
├── hooks/
│   ├── useReader.ts         # Core reading logic and state
│   └── useKeyboardControls.ts # Keyboard shortcut handling
├── utils/
│   ├── textParser.ts        # Parse text into words array
│   └── orpCalculator.ts     # Calculate optimal recognition point
├── types/
│   └── index.ts             # TypeScript interfaces
├── App.tsx                  # Main app component
├── main.tsx                 # Entry point
└── index.css                # Tailwind imports and global styles
```

## Data Flow

```
User Input (Text)
       ↓
  textParser.ts (split into words array)
       ↓
  useReader hook (manages state: currentIndex, isPlaying, speed)
       ↓
  WordDisplay (renders current word with ORP)
       ↓
  PlaybackControls (user interactions update useReader state)
```

## Key Algorithms

### ORP (Optimal Recognition Point) Calculation
```typescript
function calculateORP(word: string): number {
  const length = word.length;
  if (length <= 1) return 0;
  if (length <= 5) return Math.floor(length / 2) - 1;
  if (length <= 9) return Math.floor(length / 2);
  return Math.floor(length * 0.4);
}
```

### WPM to Interval Conversion
```typescript
function wpmToMs(wpm: number): number {
  return 60000 / wpm; // milliseconds per word
}
```

## UI Layout

```
┌─────────────────────────────────────────────────────┐
│                    Header/Title                      │
├─────────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────────┐  │
│  │                                               │  │
│  │            Text Input Area                    │  │
│  │                                               │  │
│  └───────────────────────────────────────────────┘  │
│                                                     │
│  ┌───────────────────────────────────────────────┐  │
│  │                                               │  │
│  │         WORD DISPLAY (large, centered)        │  │
│  │              with ORP marker                  │  │
│  │                                               │  │
│  └───────────────────────────────────────────────┘  │
│                                                     │
│  ══════════════════════════════════════════════════ │
│  Progress: 45/120 words │ Est: 30s remaining        │
│                                                     │
│  ┌──────────────────────────────────────────────┐   │
│  │  ⏮  ◀  ▶/⏸  ▶  ⏭   │  Speed: [====●===] 300   │
│  └──────────────────────────────────────────────┘   │
│                                                     │
│  Shortcuts: Space=Play/Pause  ←→=Navigate  R=Reset  │
└─────────────────────────────────────────────────────┘
```

## Implementation Steps

### Phase 1: Project Setup
1. Initialize Vite React TypeScript project
2. Install and configure Tailwind CSS
3. Set up project folder structure
4. Create TypeScript types/interfaces

### Phase 2: Core Components
1. Build TextInput component with word counting
2. Create WordDisplay component with ORP highlighting
3. Implement textParser utility
4. Implement orpCalculator utility

### Phase 3: Reading Logic
1. Create useReader hook with state management
2. Implement play/pause functionality with setInterval
3. Add speed control logic
4. Implement previous/next word navigation

### Phase 4: Controls & Progress
1. Build PlaybackControls component
2. Create ProgressBar component
3. Add estimated time remaining calculation
4. Implement restart functionality

### Phase 5: Keyboard Support
1. Create useKeyboardControls hook
2. Add all keyboard shortcuts
3. Display shortcuts hint in UI

### Phase 6: Polish
1. Add responsive design
2. Test edge cases (empty text, single word, special characters)
3. Add loading states and transitions
4. Final styling refinements

## State Interface

```typescript
interface ReaderState {
  text: string;
  words: string[];
  currentIndex: number;
  isPlaying: boolean;
  speed: number; // WPM
}

interface ReaderActions {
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
```

## Styling Guidelines

- **Color Scheme**: Clean, minimal with focus on readability
- **Word Display**: Large font (48-64px), high contrast
- **ORP Marker**: Red/accent color for the focus character
- **Controls**: Clear iconography, accessible button sizes
- **Responsive**: Works on desktop and tablet (min-width: 768px recommended)

## Accessibility Considerations

- ARIA labels for all controls
- Keyboard navigation support
- High contrast text
- Screen reader friendly progress announcements
