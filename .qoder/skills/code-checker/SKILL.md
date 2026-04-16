---
name: code-checker
description: Review Rust/React/TypeScript/Tauri code for anti-patterns, hacks, code smells, and pattern violations. Use when reviewing code changes, before committing, or when the user asks to check code quality.
---

# Code Checker

## Stack-Specific Checks

### Rust (Tauri Backend)

#### Error Handling
- [ ] Uses `Result<T, String>` for IPC commands
- [ ] Uses `.map_err(|e| e.to_string())` for error conversion
- [ ] No `unwrap()` or `expect()` in production code (tests OK)
- [ ] No `panic!` in command handlers

#### Tauri IPC
- [ ] Command names use `snake_case` in Rust
- [ ] Parameters use `tauri::State<'_, Type>` for state access
- [ ] State managed via `.manage()` in Builder
- [ ] Async commands use `tauri::async_runtime::spawn_blocking` for blocking ops

#### Code Quality
- [ ] No dead code (remove or mark with `#[allow(dead_code)]`)
- [ ] No unused imports
- [ ] No clone() in hot paths without justification
- [ ] Uses `&str` instead of `String` for read-only params
- [ ] Struct fields ordered by size (largest first) for alignment

#### Testing
- [ ] Tests are inline: `#[cfg(test)] mod tests`
- [ ] Tests cover edge cases, not just happy path

### React / TypeScript (Frontend)

#### State Management
- [ ] Uses Zustand stores, not local state for shared data
- [ ] No prop drilling (3+ levels)
- [ ] No `useEffect` for derived state (use memoized selectors)
- [ ] No `useState` for data that exists in store

#### Hooks
- [ ] Custom hooks start with `use`
- [ ] Hooks don't have early returns (violates rules of hooks)
- [ ] `useEffect` dependencies are complete
- [ ] Cleanup functions for subscriptions/timers

#### TypeScript
- [ ] No `any` types (use `unknown` if needed)
- [ ] Props interfaces named `{ComponentName}Props`
- [ ] Return types on exported functions
- [ ] No `@ts-ignore` without comment explaining why

#### Component Patterns
- [ ] Components are pure (same props = same output)
- [ ] No direct DOM manipulation (use refs)
- [ ] Event handlers use `useCallback` if passed to children
- [ ] Keys in lists are stable (not index)

### CSS / Styling

#### Design System Compliance
- [ ] Uses CSS variables from `App.css`
- [ ] No hardcoded colors (use `--claude`, `--accent`, etc.)
- [ ] Spacing uses `calc(var(--space) * N)`
- [ ] Font family uses `var(--font-ui)` or `var(--font-mono)`

#### Performance
- [ ] No deeply nested selectors (>3 levels)
- [ ] No `* { }` universal selectors
- [ ] Animations use `transform` and `opacity` only

### General

#### Code Duplication
- [ ] No copy-pasted logic (extract to function/component)
- [ ] No magic numbers (use named constants)
- [ ] No hardcoded strings that could be enums

#### Naming
- [ ] Variables describe what they contain
- [ ] Functions describe what they do (verb)
- [ ] Booleans start with `is`, `has`, `should`
- [ ] No abbreviations (use `session` not `sess`)

#### Comments
- [ ] Comments explain WHY, not WHAT
- [ ] No commented-out code
- [ ] TODOs have issue/ticket reference

## Anti-Patterns to Flag

### Critical (Must Fix)
- `unwrap()`/`expect()` in production Rust code
- `any` types in TypeScript
- SQL injection risks
- XSS vulnerabilities (dangerouslySetInnerHTML without sanitization)
- Race conditions in async code

### Warning (Should Fix)
- Large components (>200 lines)
- Functions with >3 parameters
- Deep nesting (>4 levels)
- Magic numbers/strings
- Inconsistent error handling

### Suggestion (Nice to Have)
- Missing tests
- Could use better naming
- Could extract smaller functions

## Output Format

```
## Code Review Results

### Critical Issues
- [File:Line] Description

### Warnings
- [File:Line] Description

### Suggestions
- [File:Line] Description

### Positive Notes
- What was done well
```
