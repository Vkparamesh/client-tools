"""Master multi-agent orchestrator coordinating Ideas, UI/UX, Design, Engineering, Security, SEO/AdSense, Growth, and QA."""

goal = args.get("goal", "Design, build, harden, and audit a new browser-based tool")
app = args.get("app", "image-tools")
route = args.get("route", "/new-tool")

phase("1. Strategy, UI/UX & Design (Parallel)")
idea_spec, ux_spec, design_spec = await parallel(
    ["idea", "ux", "design"],
    lambda role_key: agent(
        prompt={
            "idea": (
                f"Read .agents/agents/product-idea-strategist.md and .agents/skills/growth-idea-strategist/SKILL.md. "
                f"Define the target keywords, user intent, presets, and unique value for: {goal} (route: {route})."
            ),
            "ux": (
                f"Read .agents/agents/ui-ux-designer.md and .agents/skills/ui-ux-design-system/SKILL.md. "
                f"Define the 3-step UX flow, mobile layout, accessibility, and AdSense-safe spacing for: {goal}."
            ),
            "design": (
                f"Read .agents/agents/design-architect.md and .agents/skills/ui-ux-design-system/SKILL.md. "
                f"Specify Tailwind UI tokens and @client-tools/ui components to reuse for: {goal}."
            ),
        }[role_key],
        schema={"type": "string"},
        role={
            "idea": "Product & Idea Strategist",
            "ux": "UI/UX Designer",
            "design": "Design System Architect",
        }[role_key],
    ),
)
log("Phase 1 complete")

phase("2. Engine & Tool Page Implementation")
engine_out = await agent(
    prompt=(
        f"Read .agents/agents/engine-builder.md and .agents/skills/client-engine-developer/SKILL.md. "
        f"Implement pure client-side engine support for: {goal}.\n"
        f"Product spec:\n{idea_spec}"
    ),
    schema={"type": "string"},
    role="Engine Builder",
)
page_out = await agent(
    prompt=(
        f"Read .agents/agents/tool-page-builder.md and .agents/skills/seo-tool-page-builder/SKILL.md. "
        f"Build the page at '{route}' in apps/{app}.\n"
        f"UX Spec:\n{ux_spec}\nDesign Spec:\n{design_spec}\nEngine Output:\n{engine_out}"
    ),
    schema={"type": "string"},
    role="Tool Page Builder",
)
log("Phase 2 complete")

phase("3. Security, SEO/AdSense & Growth Audits (Parallel)")
sec_out, seo_out, growth_out = await parallel(
    ["sec", "seo", "growth"],
    lambda role_key: agent(
        prompt={
            "sec": (
                f"Read .agents/agents/security-privacy-engineer.md and .agents/skills/security-privacy-hardening/SKILL.md. "
                f"Audit apps/{app} and packages/* for zero-upload privacy, bounds checking, memory cleanup, and headers."
            ),
            "seo": (
                f"Read .agents/agents/seo-adsense-auditor.md and .agents/skills/adsense-seo-auditor/SKILL.md. "
                f"Audit apps/{app} for AdSense policy compliance, trust pages, JSON-LD, sitemap.xml, and canonical tags."
            ),
            "growth": (
                f"Read .agents/agents/growth-analytics-specialist.md and .agents/skills/growth-idea-strategist/SKILL.md. "
                f"Review internal links, CTR metadata, and what to log in docs/business-tracker.xlsx for {route}."
            ),
        }[role_key],
        schema={"type": "string"},
        role={
            "sec": "Security & Privacy Engineer",
            "seo": "SEO & AdSense Auditor",
            "growth": "Growth & Analytics Specialist",
        }[role_key],
    ),
)
log("Phase 3 complete")

phase("4. QA Verification")
qa_out = await agent(
    prompt=(
        "Read .agents/agents/qa-verifier.md. Run `pnpm.cmd typecheck`, `pnpm.cmd test`, and `pnpm.cmd build` "
        "in the repo root and report exact pass/fail counts and dist output."
    ),
    schema={"type": "string"},
    role="QA Verifier",
)
log("Phase 4 complete:", qa_out)

{
    "idea": idea_spec,
    "ux": ux_spec,
    "design": design_spec,
    "engine": engine_out,
    "page": page_out,
    "security": sec_out,
    "seo_adsense": seo_out,
    "growth": growth_out,
    "qa": qa_out,
}
