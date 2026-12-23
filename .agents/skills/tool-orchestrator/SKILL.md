---
name: tool-orchestrator
description: >-
  Orchestrate multiple specialist agents (Product/Idea, UI/UX, Design System,
  Engine Builder, Tool Page Builder, Security/Privacy, SEO/AdSense Auditor,
  Growth/Analytics, QA Verifier) to design, implement, harden, audit, and verify
  new browser-based tools or new niche websites in this monorepo.
---

# Tool Orchestrator

Use this skill when the user wants to design, build, audit, or scale tools and niche websites in `d:\b2c_bisnuess`.

## Full Agent Roster (`.agents/agents/`)
1. `product-idea-strategist.md` — Long-tail keyword & niche idea research.
2. `ui-ux-designer.md` — Mobile-first 3-step UX, accessibility, CLS & AdSense spacing.
3. `design-architect.md` — Tailwind design system & `@client-tools/ui` consistency.
4. `engine-builder.md` — Client-side Canvas/Web Worker processing in `packages/*-engine`.
5. `tool-page-builder.md` — Route registration, SEO copy, FAQs, and React page UI.
6. `security-privacy-engineer.md` — Zero-upload privacy, bounds, cleanup, `_headers`.
7. `seo-adsense-auditor.md` — AdSense policy, trust pages, JSON-LD, `sitemap.xml`.
8. `growth-analytics-specialist.md` — Search Console metrics, CTR, `docs/business-tracker.xlsx`.
9. `qa-verifier.md` — Runs `pnpm typecheck`, `pnpm test`, `pnpm build`.

## Available Orchestrator Scripts (`.agents/orchestrator/`)
- **Full 9-Agent Pipeline:**
  `run_workflow(ScriptPath="d:/b2c_bisnuess/.agents/orchestrator/full_product_pipeline.py", Args={"goal": "...", "app": "image-tools", "route": "/..."})`
- **Fast Dev Pipeline (Engine + Page + Audit + QA):**
  `run_workflow(ScriptPath="d:/b2c_bisnuess/.agents/orchestrator/ship_new_tool.py", Args={"tool_name": "...", "route": "/...", "app": "image-tools"})`
