---
trigger: always_on
---
# Tauri IPC API

## Adding a new command
1. Add `#[tauri::command]` fn in `src-tauri/src/lib.rs`
2. Register in `invoke_handler![...]` array
3. Add typed wrapper in `src/lib/api.ts`
4. Call from component via `api.functionName()`

## Conventions
- Backend: `snake_case` params, Tauri auto-converts to camelCase
- Frontend: `invoke<ReturnType>("command_name", { params })`
- Errors: backend returns `Result<T, String>`, frontend catches with `.catch()`
