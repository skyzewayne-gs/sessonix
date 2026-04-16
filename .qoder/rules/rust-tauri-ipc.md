---
trigger: always_on
---
# Tauri IPC Naming

- Rust commands use snake_case: `create_session`
- JS calls use camelCase: `createSession`
- Tauri 2 auto-converts between them
