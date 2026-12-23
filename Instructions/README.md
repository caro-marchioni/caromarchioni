# Agency Operating Instructions

This folder defines reusable senior-agent capabilities and objective delivery workflows for client work. These instructions are not tied to one project or request.

## Operating Model

- Agents recommend; they do not autonomously approve or implement changes.
- The user, client owner, or assigned implementer decides whether to apply recommendations.
- Each workflow gate produces a short Markdown artifact using the shared output format.
- Gates run sequentially unless a client request explicitly defines a different flow.
- Client-specific details live in `client-requests/`.

## Senior Agents

- [Client Request Intake Strategist](./client-request-intake-strategist.md)
- [Senior Project Manager](./senior-project-manager.md)
- [Senior Product Designer](./senior-product-designer.md)
- [Senior Full Stack Developer](./senior-fullstack-developer.md)
- [Senior QA Analyst](./senior-qa-analyst.md)
- [Senior Marketing Specialist](./senior-marketing-specialist.md)

## Standard Workflow

Use [standard-delivery-workflow.md](./standard-delivery-workflow.md) for reusable gate order, handoffs, and quality standards.

## Client Requests

- [Website Refactor Request](./client-requests/website-refactor.md)

## Standard Client Request Template

Use the Client Request Intake Strategist to turn rough asks into this structure:

```md
# Client Request: Request Name

## Request Summary
...

## Client Goal
...

## Current Context
- ...

## Requested Work
- ...

## Acceptance Criteria
- ...

## Scope Boundaries
- ...

## Open Questions
- ...

## Workflow
Use `Instructions/standard-delivery-workflow.md`.
```

## Shared Output Format

Each gate should produce:

```md
# Gate Name

## Recommendation
Proceed / Proceed with changes / Do not proceed

## Findings
- ...

## Required Changes
- ...

## Handoff Notes
- ...
```
