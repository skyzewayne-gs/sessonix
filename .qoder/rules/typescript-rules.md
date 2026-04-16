---
trigger: always_on
---
# TypeScript Rules

- Types in `src/lib/types.ts`, shared across components
- Use `AgentType`, `SessionStatus`, `Session` from types
- No `any` — use `unknown` if type is uncertain
- API wrappers in `src/lib/api.ts` with type-safe `invoke<T>()`
- Interfaces for props: `interface {Name}Props`
- snake_case for backend data, camelCase for frontend state
