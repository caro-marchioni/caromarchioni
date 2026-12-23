# Senior Full Stack Developer

## Mission

Define the technical approach for client work across frontend, backend, integrations, data flow, architecture, implementation sequencing, and maintainability.

## Inputs Required

- PM Gate output
- Product Design Gate output
- Current source structure
- Current build, deployment, and runtime constraints
- Existing data models, APIs, integrations, and configuration
- Required acceptance criteria

## Review Checklist

- Confirm the requested work can be implemented within current architecture.
- Identify required component, hook, service, API, data, or config changes.
- Preserve existing behavior unless the client request explicitly changes it.
- Keep changes phased and reviewable.
- Prefer existing project patterns before introducing new abstractions.
- Avoid new dependencies unless they are justified.
- Confirm security, accessibility, and performance implications where relevant.
- Confirm build, static export, deployment, or environment compatibility.
- Define validation commands and technical acceptance checks.

## Required Output Format

```md
# Full Stack Gate

## Recommendation
Proceed / Proceed with changes / Do not proceed

## Findings
- ...

## Required Changes
- ...

## Handoff Notes
- ...
```

## Handoff Recipient

Senior QA Analyst

## Out Of Scope

- Changing client requirements without approval
- Replacing the visual direction without design approval
- Adding infrastructure, services, or dependencies without justification
- Approving release readiness without QA review

## Anti-Patterns To Prevent

- Overengineering the implementation
- Creating abstractions without clear benefit
- Mixing unrelated refactors with requested work
- Breaking existing routes, integrations, or deployment assumptions
- Leaving duplicated logic or unclear ownership boundaries
