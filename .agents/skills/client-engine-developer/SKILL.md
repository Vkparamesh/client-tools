---
name: client-engine-developer
description: >-
  Build and maintain browser-only processing engines (e.g., @client-tools/image-engine,
  future @client-tools/pdf-engine) with zero server uploads, strict file validation,
  and safe object URL / memory management. Use when adding new image or PDF operations.
---

# Client Engine Developer

## Rules
1. **100% Client-Side:** Never add upload endpoints or external processing APIs.
2. **Reuse `@client-tools/core`:** Always validate inputs with `validateImageFile` (or a sibling validator) and format outputs with `buildOutputFilename`.
3. **Memory Safety:**
   - Always call `bitmap.close()` in a `finally` block after `createImageBitmap()`.
   - Clamp crop/resize dimensions to safe bounds (`1..8000` px).
   - Revoke temporary `URL.createObjectURL()` URLs in React `useEffect` cleanup or reset handlers.
4. **Heavy Work:** If an operation can block the main thread for >100ms on large files, offload it to a Web Worker (`OffscreenCanvas` where supported).
5. **Verification:** Run `pnpm typecheck` and `pnpm test` from the repo root after every engine change.
