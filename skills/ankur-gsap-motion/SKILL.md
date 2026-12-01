---
name: ankur-gsap-motion
description: Implement one restrained Ankur hero entrance with GSAP and correct cleanup.
---

# ankur-gsap-motion

Use a client leaf, scoped refs and gsap.context, reverting on unmount. Dynamically import GSAP to keep it out of unrelated routes. Respect prefers-reduced-motion and keep content visible without JavaScript. Animate transform/opacity only; no scroll hijacking or pinning in donation flows.

## Source and scope

Project-specific adaptation, not an upstream installation. Read the [pinned source](../../docs/skill-sources/ankur-gsap-motion.md) when extending this workflow.

Repository: https://github.com/greensock/gsap-skills

Commit: `aed9cfd3277740755f6bfc1155c7aa645403b760`

Upstream path: `skills/gsap-react/SKILL.md`. User requirements take precedence. Do not execute source hooks or assume upstream tools are connected.
