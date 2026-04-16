---
trigger: always_on
---
# React Components

- Functional components only, no class components
- One component per file, filename = component name
- Narrow Zustand selectors: `useStore((s) => s.field)`, not `useStore()`
- Use `useMemo` for derived data from store
- `useCallback` for handlers passed to children
- Cleanup subscriptions/timers in `useEffect` return
