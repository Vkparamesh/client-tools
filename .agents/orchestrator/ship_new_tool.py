"""Reusable orchestrator workflow to build, audit, and verify a new browser tool."""

tool_name = args.get("tool_name", "New Image Tool")
route = args.get("route", "/new-tool")
app = args.get("app", "image-tools")
spec = args.get("spec", "Implement the client-side tool and its SEO page.")

phase("1. Engine & UI Implementation")
engine_result = await agent(
    prompt=(
        f"Read .agents/skills/client-engine-developer/SKILL.md and .agents/agents/engine-builder.md. "
        f"Implement or verify the client-side engine support for '{tool_name}'. Spec: {spec}"
    ),
    schema={"type": "string"},
    role="Engine Builder",
)
log("Engine Builder:", engine_result)

page_result = await agent(
    prompt=(
        f"Read .agents/skills/seo-tool-page-builder/SKILL.md and .agents/agents/tool-page-builder.md. "
        f"Build the tool page '{tool_name}' at route '{route}' inside apps/{app}. Spec: {spec}"
    ),
    schema={"type": "string"},
    role="Tool Page Builder",
)
log("Tool Page Builder:", page_result)

phase("2. Audit & Verification")
audit_result, qa_result = await parallel(
    ["audit", "qa"],
    lambda task: agent(
        prompt=(
            "Read .agents/skills/adsense-seo-auditor/SKILL.md and audit apps/"
            + app
            + " for AdSense spacing, trust pages, and SEO metadata."
            if task == "audit"
            else "Run `pnpm.cmd typecheck`, `pnpm.cmd test`, and `pnpm.cmd build` in the repo root and report exact results."
        ),
        schema={"type": "string"},
        role="SEO & AdSense Auditor" if task == "audit" else "QA Verifier",
    ),
)

log("Audit:", audit_result)
log("QA:", qa_result)
{"engine": engine_result, "page": page_result, "audit": audit_result, "qa": qa_result}
