---
name: ankur-unslop-copy
description: Audit and edit Ankur's public-facing English copy to remove formulaic AI phrasing while preserving sourced claims, uncertainty, and the frontend demo boundaries.
---

# Ankur copy editing

Use this skill for website headlines, body copy, captions, calls to action, and short interface explanations. Read the [pinned upstream skill](../../docs/skill-sources/ankur-unslop-copy.md) and [core contract](../../docs/skill-sources/ankur-unslop-core-contract.md) before editing. This is a project adaptation of `theclaymethod/unslop` at commit `0f4a07f5ca8bb400b4d4450b00d67c6e4a30b85a` (MIT), not a claim that its prose scanner evaluates visual design.

Read the whole page first. Flag only concrete defects: interchangeable slogans, vague benefit promises, repeated metaphors, inflated claims, empty section headings, and copy that hides what a linked page actually contains. Replace the smallest span with a specific place, project, action, or record already supported by the content. Vary rhythm without turning every heading into a fragment. Preserve verified organization facts, links, dates, names, uncertainty, and all notices that identify simulated donations, registrations, financial records, and privileged controls.

When the upstream scanner scripts are available, run phrase, structure, and silhouette scans on extracted public copy before and after. Review each hit in context; a clean scan is not proof of natural writing, and a hit is not automatic permission to rewrite. Use the upstream preservation check for longer source-to-rewrite passages. Do not invent beneficiary stories, outcomes, numbers, or present-day activity to make the copy more vivid.

For visual layout, responsive behavior, and motion, use the matching Ankur frontend skills. Copy changes should improve the page hierarchy and can require a layout adjustment, but this skill does not define a visual system.
