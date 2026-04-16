---
trigger: always_on
---
# Component System

Follow the existing component architecture. All UI components are in `src/components/`.

## Component Structure
- Use functional components with hooks
- Import types from `lib/types.ts`
- Use API functions from `lib/api.ts`
- State management via Zustand stores in `store/`

## Design System Compliance
- Read DESIGN.md before creating new components
- Use CSS variables from `App.css`
- Follow existing component patterns
- Use Geist font for UI, JetBrains Mono for code
