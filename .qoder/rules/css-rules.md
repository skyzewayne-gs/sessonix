---
trigger: always_on
---
# CSS Rules

## Variables (never hardcode)
- Background: `--bg`, `--surface`, `--hover`
- Text: `--text`, `--text-bright`, `--text-dim`
- Colors: `--accent`, `--success`, `--warning`, `--error`
- Agents: `--claude`, `--codex`, `--gemini`
- Spacing: `calc(var(--space) * N)` (base = 4px)
- Radius: `--radius` (6px), `--radius-lg` (12px)
- Fonts: `--font-ui` (Geist), `--font-mono` (JetBrains Mono)

## Styling
- Single `App.css` file, no CSS modules
- Dark mode only, `color-scheme: dark`
- Transitions: 100ms micro, 150ms short, 250ms medium
- No bounce, spring, or parallax animations
- BEM-like naming: `.component-element`
