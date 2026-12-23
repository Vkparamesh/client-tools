---
name: adsense-seo-auditor
description: >-
  Audit tool pages and apps for Google AdSense policy compliance, privacy accuracy,
  and technical SEO readiness before deploying or applying for monetization.
---

# AdSense & SEO Auditor

## Audit Checklist
1. **AdSense Policy & UX Safety:**
   - Verify `<AdSlot>` components have clear visual separation from Upload, Process, and Download buttons (no accidental-click traps).
   - Confirm trust pages exist and are linked in the footer: `/about`, `/contact`, `/privacy-policy`, `/terms`.
   - Confirm `/contact` does not still contain placeholder `.example` emails before live AdSense submission.
2. **Content Quality (Low-Value Content Prevention):**
   - Every tool route must have unique `<title>`, `<meta name="description">`, `<h1>`, instructions, supported formats, limitations, FAQs, and internal links.
3. **Privacy Positioning:**
   - Describe file handling as **local browser file processing** (never claim "zero network requests" if ads or analytics are present).
4. **Technical SEO Verification:**
   - Run `pnpm build` and inspect `apps/<app>/dist/`:
     - `sitemap.xml` includes all routes.
     - `robots.txt` is present.
     - Each route has its own `dist/<route>/index.html` with `<link rel="canonical">` and Open Graph tags.
