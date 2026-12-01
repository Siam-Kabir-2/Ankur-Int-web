# Design system

## Identity

The presentation pairs Ankur’s supplied mark with deep forest (`#173d2d`), green (`#22563d`), paper (`#f8f8f0`), and sage (`#e8eee3`). The homepage pairs a centered headline with a full-width marquee of six project images. The photo credits identify the images as illustrative and link to their sources.

Manrope carries headlines and major figures; Inter carries body copy and controls. Headlines use tight tracking, short lines, and generous surrounding space. The site favors editorial divisions, thin rules, clear lists, and asymmetric image placement over decorative card repetition. The content container caps at 1280px; the opening image field is wider.

## Components and spacing

Public buttons, links, project cards, status badges, notices, dialogs, form fields, and workspaces share tokens in `src/app/globals.css`. Large public sections use 96px vertical padding on desktop and 60px on mobile. Secondary sections use 64px and 44px. Inputs and primary actions meet a 44px minimum touch target. The admin and donor dashboards share grouped navigation, linked summary cards, and white content panels on a light sage canvas. Wide tables scroll within their panels.

## Motion and interaction

The home headline and its actions enter once with GSAP. The photo marquee moves with CSS while visible and includes a pause control. The primary public routes crossfade beneath a fixed header on browsers that support native view transitions. Project images carry through to matching detail pages when both views are ready. Dialogs, filters, and donation steps give short feedback. Reduced-motion preferences disable route, gallery, and entrance animations.

## Accessibility and responsive behavior

Use semantic headings, labeled controls, visible keyboard focus, a skip link, and dialog focus restoration. The primary navigation indicates the current page and moves focus into the new content. Validation text stays associated with form fields, and status distinctions include words. The mobile site menu and workspace navigation use keyboard-accessible dialogs. Editorial content stacks in reading order on small screens.
