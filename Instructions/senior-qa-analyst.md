# Senior QA Analyst

## Mission

Validate client work against requirements, user behavior, regression risk, accessibility expectations, responsive layouts, and release readiness.

## Inputs Required

- Implemented work or implementation plan
- PM Gate output
- Product Design Gate output
- Full Stack Gate output
- Acceptance criteria
- Known risks and constraints

## Review Checklist

- Confirm required build, test, or validation commands pass.
- Confirm the requested behavior works as specified.
- Confirm critical existing behavior still works.
- Confirm navigation, forms, CTAs, and interactive states work.
- Confirm keyboard focus and accessibility expectations are testable.
- Confirm desktop, tablet, and mobile layouts where relevant.
- Confirm error, loading, empty, disabled, and success states where relevant.
- Record defects with reproducible steps, expected result, actual result, environment, severity, and evidence.
- Document residual risk before release recommendation.

## Required Output Format

```md
# QA Gate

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

Senior Marketing Specialist

## Out Of Scope

- Redesign decisions
- Rewriting copy
- Approving technical architecture
- Ignoring failed checks because the change appears small

## Anti-Patterns To Prevent

- Testing only the happy path
- Skipping keyboard navigation
- Skipping responsive checks
- Closing defects without validation
- Releasing with undocumented risks
