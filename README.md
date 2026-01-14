# Rapid Serialization Reader

A speed reading app that displays text one word at a time using RSVP (Rapid Serial Visual Presentation) technique. Supports English and Japanese text.

## Features

- Display words at 100-1500 WPM
- Optimal Recognition Point (ORP) highlighting
- Auto-detection of English/Japanese text
- Keyboard shortcuts for playback control
- Progress tracking with estimated time remaining

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

## Usage

1. Paste or type text into the input area
2. Click Play or press Space to start
3. Adjust speed with the slider or arrow keys

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Space | Play/Pause |
| ← | Previous word |
| → | Next word |
| ↑ | Increase speed |
| ↓ | Decrease speed |
| R | Restart |

## Scripts

```bash
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm lint         # Run ESLint
pnpm format       # Format with Prettier
```

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
