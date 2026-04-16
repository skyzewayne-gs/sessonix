---
trigger: always_on
---
# Error Handling

- Commands return `Result<T, String>`
- Use `.map_err(|e| e.to_string())` for error conversion
- Frontend shows errors via `showToast()`
