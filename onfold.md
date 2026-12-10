# Komanica - Framer Template for AI Studios

## Overview

**Product:** Komanica - Framer Template for AI Studios
**URL:** https://komanica.framer.website/
**Surface type:** marketing
**Audience:** Business decision-makers and potential customers
**Brand character:** Conversion-focused marketing presence with a rich, diverse color palette and 4 typefaces.

### Design Principles

- Consistency over novelty — reuse existing patterns before inventing new ones.
- Token-driven — every visual decision references a token, not a magic number.
- Accessible by default — compliance is a baseline, not a feature.

## Colors

| Token | Value | Role |
|-------|-------|------|
| color-9 | `#F5F5F5` | Background |
| color-8 | `#E0E0E0` | Surface |
| color-1 | `#1A1A1A` | Text Primary |
| color-2 | `#0000EE` | Text Primary |
| color-3 | `#4D4D4D` | Text Primary |
| color-4 | `#5C5C5C` | Text Primary |
| color-5 | `#808080` | Text Secondary |
| color-6 | `#FF2605` | Accent |
| color-7 | `#CBC9C3` | Text Light |
| color-10 | `#FFFFFF` | Text Light |

## Typography

**Font stack:** Manrope, Geist, sans-serif, Geist Mono

| Level | Size | Usage |
|-------|------|-------|
| text-xs | 12px | Captions, metadata |
| text-sm | 14px | Labels, secondary text |
| text-base | 18px | Body text (default) |
| text-lg | 24px | Subheadings, emphasis |
| text-xl | 27px | Section headings |
| text-2xl | 36px | Section headings |
| text-3xl | 64px | Section headings |
| text-4xl | 80px | Section headings |
| text-9 | 100px | General use |
| text-10 | 114px | General use |
| text-11 | 160px | General use |

**Weight scale:** 400 · 500 · 600 · 700 · 800
**Line heights:** 109.166px · 137px · 219px · 120px · 18.2px · 15px · 20px · 21px · 28.0001px · 36px · 44px · 64px · 15.6px

## Spacing

**Base unit:** 4px

`space-1: 4px` · `space-2: 7px` · `space-3: 8px` · `space-4: 10px` · `space-5: 12px` · `space-6: 14px` · `space-7: 15px` · `space-8: 16px` · `space-9: 20px` · `space-10: 22px` · `space-11: 24px` · `space-12: 32px` · `space-13: 84px` · `space-14: 86px` · `space-15: 98px` · `space-16: 100px` · `space-17: 168px`

## Shapes

**Border radius:** `radius-sm: 6px` · `radius-md: 8px` · `radius-lg: 10px` · `radius-xl: 999px`

## Elevation

- **shadow-sm:** `rgba(0, 0, 0, 0.17) 0px 0.602187px 1.56569px -1.5px, rgba(0, 0, 0, 0.14) 0px 2.28853px 5.95019px -3px, rgba(0, 0, 0, 0.02) 0px 10px 26px -4.5px`

## Motion

- **duration-fast:** `all`
- **duration-fast:** `none`

## Components

- **Buttons:** 2 detected
- **Links:** 73 detected
- **Inputs:** 26 detected
- **Lists:** 1 detected
- **Forms:** 2 detected
- **Images:** 79 detected

## Do's and Don'ts

### Do

- Reference tokens by name, not raw values — agents and developers should use `color.text.primary`, not `#171717`.
- Define all interactive states: default, hover, focus-visible, active, disabled.
- Use the spacing scale for all padding, margin, and gap values.
- Write content in sentence case. Reserve ALL CAPS for acronyms only.
- Test every component at the smallest and largest breakpoint before shipping.

### Don't

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (6px, 8px, 10px, 999px).
- Do not use full-uppercase text for body or paragraph content.
- Do not nest interactive elements (e.g. buttons inside links).
- Do not ship components without defining hover, focus-visible, and disabled states.

## Writing Tone

Concise, confident, implementation-focused. Avoid filler preambles.

## Authoring Workflow

When creating or updating a component guideline for this system, follow this sequence:

1. **State the intent** — one sentence on what the component does and why it exists.
2. **Map tokens** — list every color, spacing, typography, and radius token the component uses. No raw values.
3. **Define anatomy** — break the component into named parts (container, label, icon, etc.) with their token assignments.
4. **Specify states** — document every state: default, hover, focus-visible, active, disabled, loading, error, empty.
5. **Describe interactions** — keyboard, pointer, and touch behavior, including edge cases (long content, overflow, truncation).
6. **Add accessibility criteria** — write testable pass/fail checks (e.g. "focus ring must be visible at 3:1 contrast").
7. **List anti-patterns** — concrete examples of misuse with a brief explanation of why each is wrong.
8. **Close with a QA checklist** — a mechanical list of verifiable items (see Definition of Done below).

## Required Output Structure

Every component guideline produced from this system must contain these sections, in order:

1. Overview — purpose, when to use, when not to use.
2. Tokens and foundations — all referenced tokens from the tables above.
3. Anatomy and variants — named parts, variant matrix, responsive behavior.
4. States and interactions — full state table, keyboard/pointer/touch behavior.
5. Accessibility — ARIA attributes, contrast requirements, focus management, screen reader behavior.
6. Content guidelines — copy length, tone, capitalisation, placeholder text rules.
7. Anti-patterns — explicit examples of what not to build, with reasoning.

## Component Requirements

Every component built against this system must:

- Reference only tokens defined in the tables above — no hardcoded hex, px, or font values.
- Define all interactive states: default, hover, focus-visible, active, disabled, loading, error.
- Specify responsive behavior at the smallest and largest supported breakpoint.
- Handle edge cases: empty state, overflow / truncation, maximum content length.
- Include keyboard navigation (Tab, Enter, Escape, Arrow keys where applicable).
- Document ARIA roles, labels, and live-region behavior where relevant.
- Include known page component density: - **Buttons:** 2 detected
- **Links:** 73 detected
- **Inputs:** 26 detected
- **Lists:** 1 detected
- **Forms:** 2 detected
- **Images:** 79 detected

## Definition of Done

A component is not complete until every item below is checked:

- Renders correctly in its default state (smoke test).
- All states documented and visually verified (hover, focus, disabled, loading, error, empty).
- All visual values use design tokens — zero hardcoded values.
- Keyboard navigation works without a pointer.
- No critical accessibility violations (contrast, ARIA, focus order).
- Tested at smallest and largest breakpoint.
- Anti-patterns section lists at least one concrete misuse example.
- Documentation covers purpose, usage, props/API, and limitations.
