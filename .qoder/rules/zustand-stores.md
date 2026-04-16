---
trigger: always_on
---
# Zustand Stores

- All stores in `src/store/`
- `sessionStore` — session CRUD, activeSessionId
- `projectStore` — project CRUD, activeProjectPath
- `settingsStore` — settings + agentAvailability
- `uiStore` — sidebar, zoom, theme, launcher state
- `templateStore` — session templates

## Patterns
- Never use `useState` for data that belongs in a store
- Use `persist` middleware only for UI preferences
- Actions are methods inside the store, not external functions
