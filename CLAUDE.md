# Zeluna — Project Guidelines

## Workflow: GSD Core (Get Shit Done)
Source: https://github.com/open-gsd/gsd-core

Follow this five-phase loop for every milestone:

1. **Discuss** — Capture all implementation decisions before planning anything.
2. **Plan** — Research, decompose, and verify the plan fits a fresh context window. Use subagents for heavy research.
3. **Execute** — Run tasks in parallel waves. Each executor starts with a clean context.
4. **Verify** — Walk through what was built. Diagnose and fix before declaring done.
5. **Ship** — Create the PR, archive the phase, repeat for the next milestone.

### Key rules:
- Avoid context bloat. Delegate heavy research/planning to fresh-context subagents.
- Never declare a task done without verifying the actual built output.
- Never push directly to `main`. Always branch → commit → PR.

---

## Frontend: UI UX Pro Max Skill
Source: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

When building any UI screen or component, apply these principles:

### Design System
- Define a complete design system in `constants/` before writing any UI:
  - Color palette (primary, secondary, background, surface, text, error, success)
  - Typography scale (font family, sizes, weights, line heights)
  - Spacing scale (4px base grid)
  - Border radius tokens
  - Shadow/elevation tokens

### UI Rules
- Every screen must be visually intentional — no unstyled placeholder layouts.
- Use `react-native-safe-area-context` on every screen root.
- Ensure contrast ratios meet WCAG AA (4.5:1 for text).
- Apply consistent spacing from the spacing scale — no magic numbers.
- All touch targets must be ≥ 44×44px.
- Animations and transitions should feel natural (150–300ms, ease curves).
- Dark mode support must be considered from the start (use semantic color tokens, not hardcoded hex).

### Component Rules
- Every component lives in `components/` and is exported from `components/index.ts`.
- Components must be self-contained: no style leaking, no hardcoded screen-specific logic.
- Use `StyleSheet.create()` for all styles — no inline style objects.
- Props must be typed with TypeScript interfaces.

### Pre-delivery checklist (before marking any UI task done):
- [ ] Consistent spacing and alignment
- [ ] Typography hierarchy is clear
- [ ] Color contrast passes AA
- [ ] Touch targets are large enough
- [ ] Safe area insets applied
- [ ] Tested on both small (SE) and large (Pro Max) screen sizes
- [ ] No hardcoded colors — all from `constants/`

---

## Project Stack
- React Native + Expo (SDK 56)
- TypeScript (strict mode)
- Expo Router (file-based navigation)
- Supabase (auth + database) — configured in `lib/`

## Folder Structure
```
/app          — routes and screens (Expo Router)
/components   — reusable UI components
/constants    — colors, fonts, spacing, fixed strings
/hooks        — reusable logic / custom hooks
/lib          — Supabase client and utilities
/assets       — images and icons
```
