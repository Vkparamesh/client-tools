---
name: seo-tool-page-builder
description: >-
  Create a new SEO-optimized tool page in an app (such as apps/image-tools) using
  @client-tools/ui and @client-tools/seo. Use when adding a new tool URL, route,
  instructions, FAQs, and static SEO metadata.
---

# SEO Tool Page Builder

## Checklist for Every New Tool Page
1. **Register Route Metadata:**
   - Add the tool entry to `TOOL_ROUTES` in `apps/<app>/src/data/routes.ts` with unique `path`, `shortName`, `toolName`, `title`, `description`, `summary`, and `faqs`.
   - Mirror the route entry in `apps/<app>/scripts/generate-seo-files.mjs` so `dist/<route>/index.html` and `dist/sitemap.xml` are generated at build time.
2. **Build the Page Component:**
   - Create `apps/<app>/src/pages/<ToolName>Page.tsx`.
   - Call `usePageSeo(routeMeta)` at the top of the component.
   - Wrap the tool UI in `<ToolPageShell>` from `@client-tools/ui`.
   - Include: 1 clear `<h1>`, working interactive tool, step-by-step `instructions`, `supportedFormats`, honest `limitations`, unique `faqs`, and `relatedTools` internal links.
   - Manage preview Blob URLs with `useObjectUrl()` so they are always revoked.
3. **Wire Router:**
   - Add `<Route path="/..." element={<... />} />` in `apps/<app>/src/App.tsx`.
4. **Avoid Thin Content:**
   - Never clone a page by only swapping the tool name; write format-specific advice, quality tips, and real FAQs.
