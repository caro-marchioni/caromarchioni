# Learning TSX In This Project

## The Rule

Use `.tsx` when a file returns UI.

Use `.ts` when a file only contains logic, data, config, helpers, or types.

## Current Project Structure

This project already follows that split:

```txt
src/app/                         Route files and Next app setup
src/components/                  Reusable UI components written in .tsx
src/hooks/                       Reusable behavior written in .ts
src/config/                      Editable constants written in .ts
src/lib/                         Shared data written in .ts
src/types/                       TypeScript types written in .ts
```

## What TSX Is

TSX is TypeScript plus JSX.

JSX is the React syntax that lets components describe UI:

```tsx
export function HeroSection() {
  return (
    <section className="gallery-hero">
      <h1>Hello</h1>
    </section>
  );
}
```

That looks like HTML, but it is React UI syntax. TypeScript checks it because the file is `.tsx`.

## Where To Start

Start with this file:

```txt
src/components/home/HeroSection.tsx
```

It is a good first TSX file because it mostly renders content and has almost no logic.

Then read:

```txt
src/components/layout/GlobalNav.tsx
src/components/ui/NavLogo.tsx
src/components/home/ContactSection.tsx
```

These show how small UI components are composed together.

## What To Notice

### Components Are Functions

```tsx
export function SkillsSection() {
  return (...);
}
```

A component is a function that returns UI.

### JSX Uses `className`

React uses `className`, not `class`:

```tsx
<section className="timeline-section">
```

### Lists Use `map`

Repeated UI is created from data:

```tsx
{resume.skills.map((skill) => (
  <span key={skill}>{skill}</span>
))}
```

The `key` helps React track each item.

### Props Pass Data Into Components

```tsx
<ContactSection onOpenContact={() => setIsContactOpen(true)} />
```

`onOpenContact` is a prop. It lets the parent pass behavior into the child component.

### Hooks Keep Logic Out Of UI

This file contains behavior:

```txt
src/hooks/useContactForm.ts
```

This file renders UI:

```txt
src/components/home/ContactModal.tsx
```

That separation keeps components easier to read.

## Stable Architecture Pattern

Use this pattern as the project grows:

```txt
Component.tsx        UI markup and composition
useFeature.ts        behavior and state
featureConfig.ts     editable constants
featureTypes.ts      TypeScript types
feature.css          styling, if styles are split later
```

## What Not To Do

Do not move React UI into raw HTML strings.

Avoid this:

```ts
const html = "<section><h1>Hello</h1></section>";
```

It is harder to type-check, harder to maintain, and less secure.

## Security Notes

- Avoid `dangerouslySetInnerHTML`.
- Keep secrets out of frontend code.
- Prefer typed props and typed config.
- Keep user input handling in hooks or services.
- Run `npm run build` after structural changes.

## Learning Path

1. Read `HeroSection.tsx`.
2. Read `SkillsSection.tsx`.
3. Read `ContactSection.tsx`.
4. Read `ContactModal.tsx`.
5. Read `useContactForm.ts`.
6. Compare `page.tsx` before and after the refactor: it now composes sections instead of owning all markup and behavior.
