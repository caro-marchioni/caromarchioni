# Client Request: Website Refactor

## Request Summary

Refactor the current Next.js resume website so it is better structured, easier to maintain, and aligned with senior engineering best practices.

## Client Goal

Keep the site behavior and visual direction intact while separating responsibilities across components, hooks, config, types, and styling boundaries.

## Current Context

- Active repo: `/Users/caromarchioni/Documents/Repos/caromarchioni`
- Main homepage: `src/app/page.tsx`
- Main stylesheet: `src/app/globals.css`
- Resume data source: `src/lib/resume.ts`
- Current site uses Next.js App Router and static export.

## Requested Refactor Direction

- Keep `page.tsx` focused on composition.
- Extract reusable layout components.
- Extract homepage sections into focused components.
- Extract contact form behavior into a hook.
- Extract experience rail behavior into a hook.
- Move editable nav/contact constants into config.
- Move shared resume types into a dedicated type file if useful.
- Preserve current routes and static export behavior.

## Request-Specific Acceptance Criteria

- `npm run build` passes.
- Homepage renders all current sections.
- `/about` renders and back navigation works.
- Every `/experience/[slug]` route generated from `resume.experience` works.
- Global nav works on homepage and secondary pages.
- Contact modal opens, closes, submits, and preserves current EmailJS behavior.
- Keyboard focus is visible for nav, CTAs, cards, modal close, and form submit.
- Desktop, tablet, and mobile layouts are reviewed.
- Copy remains aligned with `CV.md`.

## Scope Boundaries

- Do not move JSX into raw HTML strings or external HTML files.
- Do not introduce a CMS, database, or backend service.
- Do not change deployment strategy unless required by the refactor.
- Do not redesign the visual system unless requested separately.
- Do not change CV content unless requested separately.

## Workflow

Use `Instructions/standard-delivery-workflow.md`.
