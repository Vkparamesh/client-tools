---
name: ui-ux-design-system
description: >-
  Design accessible, mobile-first, low-CLS tool interfaces and consistent Tailwind
  UI components in @client-tools/ui while keeping AdSense ad slots safely separated
  from interactive buttons.
---

# UI/UX & Design System

## Standards
1. **3-Step Ergonomics:** Drop/Select → Configure → Preview & Download with zero clutter.
2. **Mobile-First & Accessible:** Touch targets ≥ 44×44px, semantic labels (`<label htmlFor>`), keyboard-navigable dropzones, and `role="alert"` for errors.
3. **Zero CLS (Core Web Vitals):** Reserve fixed `min-h-[90px]` on `<AdSlot>` and explicit dimensions/containers on previews.
4. **AdSense-Safe Spacing:** Maintain generous whitespace/padding between `<AdSlot>` and Upload, Process, or Download buttons so users never misclick.
