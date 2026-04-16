# Milestone 1: Claude CLI Integration

## Stack Analysis

### Backend (Rust/Tauri 2)
| Component | Purpose |
|-----------|---------|
| `lib.rs` | 17 IPC commands, `detect_agents()` checks PATH |
| `adapters/claude.rs` | Builds `("claude", args, env)` command |
| `pty_manager.rs` | Spawns PTY, validates with `which::which()` |
| `hooks.rs` | Installs hooks to `~/.claude/settings.json` |
| `session_manager.rs` | Creates sessions with `--session-id` |

### Frontend (React/TypeScript)
| Component | Purpose |
|-----------|---------|
| `lib/api.ts` | `detectAgents()` wrapper, all IPC calls |
| `store/sessionStore.ts` | Session CRUD state |
| `components/` | 16 UI components |

### Key Dependencies
- `which = "7"` — binary detection
- `portable-pty = "0.8"` — PTY spawning
- `tauri-plugin-dialog = "2"` — native dialogs

## Current Claude Flow

```
Frontend: createSession({agent_type: "claude"})
    |
    v
Backend: ClaudeAdapter::build_command() -> ("claude", [args], {})
    |
    v
Backend: pty_manager.create_session() -> which::which("claude")
    |
    +-- Not found -> Error: 'claude' not found in PATH
    |
    +-- Found -> Spawn PTY process
```

## Integration Strategy

### Option B: Guided Install with UI (Recommended)

**Flow:**
```
User clicks "New Session" -> Claude selected
    |
    v
detectAgents() returns {claude: false}
    |
    v
Show Install Dialog (native Tauri dialog)
    |
    +-- User clicks "Install" -> Trigger install_claude_cli()
    |       |
    |       v
    |   Check Node.js -> npm install -g @anthropic-ai/claude-code
    |       |
    |       v
    |   Verify -> Reload detectAgents()
    |
    +-- User clicks "Cancel" -> Show manual install instructions
```

## Implementation Plan

### Phase 1: Backend Commands
- Add `check_nodejs()` -> bool
- Add `install_claude_cli()` -> Result<(), String>
- Add `verify_claude_install()` -> bool

### Phase 2: Frontend Integration
- Add install dialog component
- Hook into session creation flow
- Show progress during install

### Phase 3: Error Handling
- Node.js not installed -> Link to download
- Permission denied -> Suggest sudo or npx
- Network error -> Retry logic

## Files to Modify

| File | Change |
|------|--------|
| `src-tauri/src/lib.rs` | Add 3 new commands |
| `src-tauri/src/adapters/claude.rs` | Add install helper |
| `src/lib/api.ts` | Add API wrappers |
| `src/components/` | Add install dialog |

## Acceptance Criteria

- [ ] Detect missing Claude CLI before session creation
- [ ] Show native install dialog
- [ ] Install via npm global
- [ ] Verify installation success
- [ ] Handle Node.js missing error
- [ ] Support Windows/macOS/Linux
