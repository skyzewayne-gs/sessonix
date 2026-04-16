---
trigger: always_on
---
# Project Architecture

## Two-process model
- Rust backend: PTY sessions, SQLite, agent detection
- React frontend: xterm.js terminals, Tauri IPC

## Data flow
- PTY output: Agent → PTY → reader thread → ring_buffer + emit("pty-output") → frontend
- Session switch: detach(A) → hide/show DOM → attach(B) → drain buffer

## Key directories
- `src-tauri/src/` — Rust backend modules
- `src-tauri/src/adapters/` — Agent adapters (claude, codex, gemini, shell)
- `src/components/` — React UI components
- `src/store/` — Zustand state stores
- `src/lib/` — API wrappers, types, utilities
- `src/hooks/` — Custom React hooks
