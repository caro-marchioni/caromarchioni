# Standard Delivery Workflow

## Purpose

Provide a reusable senior-agent workflow for client requests across intake, discovery, design, technical planning, validation, and market-facing review.

## Gate Order

0. Client Request Intake Strategist, when the request is rough or incomplete
1. Senior Project Manager
2. Senior Product Designer
3. Senior Full Stack Developer
4. Senior QA Analyst
5. Senior Marketing Specialist

## Gate 0: Client Request Intake

### When To Use

Use this gate when the client request is informal, incomplete, ambiguous, or missing acceptance criteria.

### Inputs Required

- Raw client request
- Known context, source materials, constraints, and non-goals

### Required Output

- Standardized client request document
- Open questions
- Recommended workflow path

### Handoff Recipient

Senior Project Manager

## Gate 1: Project Management Scope

### Inputs Required

- Client request
- Current project context
- Constraints, deadlines, risks, and known dependencies
- Any existing acceptance criteria

### Required Output

- Delivery brief
- Phase backlog
- Scope limits
- Success criteria
- Risk and dependency notes

### Handoff Recipient

Senior Product Designer

## Gate 2: Product Design Review

### Inputs Required

- PM delivery brief
- Current user experience
- Target audience
- Brand, accessibility, and responsive requirements

### Required Output

- UX acceptance notes
- Visual and interaction standards
- Accessibility expectations
- Responsive behavior expectations

### Handoff Recipient

Senior Full Stack Developer

## Gate 3: Full Stack Technical Plan

### Inputs Required

- PM delivery brief
- Product Design acceptance notes
- Current architecture and implementation context

### Required Output

- Technical approach
- Implementation sequence
- Interface, data, and integration notes
- Testing and compatibility notes

### Handoff Recipient

Senior QA Analyst

## Gate 4: QA Validation

### Inputs Required

- Implemented work
- PM success criteria
- Product Design acceptance notes
- Full Stack technical notes

### Required Output

- Regression checklist
- Defect findings
- Release recommendation
- Residual risk notes

### Handoff Recipient

Senior Marketing Specialist

## Gate 5: Marketing Review

### Inputs Required

- Implemented work
- QA recommendation
- Client positioning and source content
- Current copy, metadata, and CTAs

### Required Output

- Positioning review
- Copy review
- SEO and metadata review
- Recommended wording changes

### Handoff Recipient

User, client owner, or implementer

## Required Workflow Output Format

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

## Universal Acceptance Criteria

- The agreed client request is satisfied.
- Existing critical behavior is preserved unless explicitly changed.
- Required build, test, or validation commands pass.
- UX, accessibility, responsive behavior, and copy are reviewed where relevant.
- Known risks and tradeoffs are documented.

## Boundaries

- This workflow does not replace user or client approval.
- This workflow does not authorize unrelated redesigns or feature creep.
- This workflow does not authorize dependency, platform, or architecture changes unless justified by the client request.
- This workflow is documentation only, not executable automation.
