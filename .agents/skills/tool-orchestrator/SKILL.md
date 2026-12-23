---
name: tool-orchestrator
description: >-
  Orchestrate multiple specialist agents (Engine Builder, Tool Page Builder,
  SEO/AdSense Auditor, QA Verifier) to design, implement, audit, and verify new
  browser-based tools or new niche websites in this monorepo.
---

# Tool Orchestrator

Use this skill when the user wants to build a new tool, batch-create multiple tools, or launch a new niche app (e.g., `apps/pdf-tools`, `apps/dev-tools`).

## Reusable Agent Roles (defined in `.agents/agents/`)
1. `engine-builder` — Implements pure client-side processing in `packages/*-engine`.
2. `tool-page-builder` — Builds the React page, registers routes, and adds SEO copy/FAQs.
3. `seo-adsense-auditor` — Audits generated HTML, sitemap, AdSense spacing, and privacy copy.
4. `qa-verifier` — Runs `pnpm typecheck`, `pnpm test`, and `pnpm build`, reporting exact results.

## How to Orchestrate
- **Single tool:** Run `.agents/orchestrator/ship_new_tool.py` via `run_workflow(ScriptPath="d:/b2c_bisnuess/.agents/orchestrator/ship_new_tool.py", Args={"tool_name": "...", "route": "/...", "app": "image-tools"})`.
- **Multiple tools:** Fan out `engine-builder` and `tool-page-builder` with `parallel()` in `run_workflow`, then run `seo-adsense-auditor` and `qa-verifier` sequentially at the end.
- **Interactive delegation:** You can also call `define_subagent` using the prompts in `.agents/agents/*.md` and invoke them with `invoke_subagent`.
