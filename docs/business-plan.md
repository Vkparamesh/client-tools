# Online Tools Website Business Plan
## A low-cost, SEO-driven, AdSense monetization business

**Business concept:** Build free browser-based online tools, attract visitors through Google Search, and generate revenue through Google AdSense.

**Initial budget:** ₹0–₹5,000  
**Target monthly revenue:** ₹30,000–₹50,000  
**Target audience:** International English-speaking users, including India, USA, UK, Canada and Australia.

---

## 1. Business Model

The business is called an **SEO-driven, ad-supported utility website business**.

1. Build useful free online tools.
2. Publish individual pages for each tool.
3. Optimize pages for Google Search.
4. Attract organic visitors.
5. Display Google AdSense advertisements.
6. Earn revenue from eligible ad impressions and clicks.

### Revenue model

Website visitors → Free tools → Advertisements → AdSense revenue.

### Why choose this model?

- Very low initial investment.
- No mandatory backend, payment gateway, customer account system, or subscription management.
- Potential to attract international traffic.
- Multiple tools can share the same codebase.
- Processing can happen entirely in the user's browser.

### Main disadvantage

The business depends heavily on traffic. Building tools is relatively straightforward; getting people to discover and use them through search engines is the harder part.

---

## 2. Business Model Comparison

| Factor | Free tools + AdSense | SaaS |
|---|---|---|
| Revenue | Advertisements | Subscriptions |
| Initial cost | Very low | Low to moderate |
| Development | Low to moderate | Moderate to high |
| Customer acquisition | SEO and traffic | Sales and marketing |
| Customer support | Usually lower | Usually higher |
| Revenue predictability | Lower | Potentially higher |
| Customers needed | Many visitors | Fewer paying customers |

### Example revenue calculations (Illustrative RPM ₹100–₹300)

| Monthly revenue | Approximate monthly pageviews |
|---|---:|
| ₹10,000 | 33,000–100,000 |
| ₹30,000 | 100,000–300,000 |
| ₹50,000 | 167,000–500,000 |

---

## 3. Technology Stack

- **Frontend:** React + TypeScript + Vite
- **Static rendering:** Vike (or Vite SSG prerendering)
- **Styling:** Tailwind CSS
- **Hosting:** Cloudflare Pages
- **Source control / Monorepo:** GitHub + pnpm + Turborepo
- **Testing:** Vitest + Playwright
- **Image processing:** Canvas API, OffscreenCanvas, Web Workers
- **PDF processing (future):** pdf-lib + PDF.js
- **Monetization & SEO:** Google AdSense + Google Search Console

---

## 4. Client-Side Processing and Privacy

- Process files in the browser without uploading to an application server.
- Never collect filenames or file contents in analytics.
- Revoke temporary object URLs (`URL.revokeObjectURL`).
- Validate file size and format and handle large files safely.
- Describe the service accurately as **local file processing** (ads and analytics still make external network requests).

---

## 5. Initial Website and Tools

Start with one image-tools website and five core tools:

1. Image Compressor (`/compress-image`)
2. Image Resizer (`/resize-image`)
3. JPG to WebP Converter (`/convert-jpg-to-webp`)
4. PNG to JPG Converter (`/png-to-jpg`)
5. Image Cropper (`/crop-image`)

Required trust & navigation pages:
- Homepage (`/`)
- Tutorials / Guides (`/guides`)
- About Us (`/about`)
- Contact Us (`/contact`)
- Privacy Policy (`/privacy-policy`)
- Terms of Service (`/terms`)

---

## 6. Budget & Launch Roadmap

- **Initial target expenditure:** ₹0 (custom domain optional when ready for AdSense).
- **First 14 days:** Brand & niche → Compressor → Resizer & Converters → Cropper & SEO pages → Mobile/Perf testing → Cloudflare Pages deploy → Google Search Console → Launch.
- **First 90 days:** Index pages, track Search Console impressions/clicks, expand based on real demand, evaluate AdSense readiness.
