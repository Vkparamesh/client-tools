---
name: security-privacy-hardening
description: >-
  Audit and harden browser-based tools for client-side privacy, strict file validation,
  memory safety, and Cloudflare Pages security headers (_headers).
---

# Security & Privacy Hardening

## Checklist
1. **Zero-Upload Verification:** Confirm no `fetch()` / `XMLHttpRequest` / `<form action>` sends user files, filenames, or file contents anywhere.
2. **Input & Resource Bounds:** Enforce MIME allowlists and `DEFAULT_MAX_FILE_BYTES` (25 MB) via `@client-tools/core`. Clamp Canvas dimensions (`1..8000` px) and always call `bitmap.close()` and `URL.revokeObjectURL()`.
3. **Security Headers (`apps/<app>/public/_headers`):**
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: SAMEORIGIN`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
   - CSP configured cleanly without breaking Vite bundles or (later) Google AdSense domains.
4. **Truthful Privacy Copy:** Describe processing as **local browser file processing** (disclosing that ads/analytics make external requests).
