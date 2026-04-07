# Candidate File Map

## Primary source anchors
- `browser/components/`
- `toolkit/components/`
- `devtools/client/`
- `testing/`

## Highest-probability target area
### `devtools/client/`
Reason: the scenario is explicitly devtools-adjacent, so implementation should start in DevTools UI surfaces before expanding outward.

## First-pass inspection strategy
### `devtools/client/`
Inspect likely panel and shared UI surfaces, including:
- panel/sidebar implementations
- shared component patterns
- Fluent-backed UI
- existing browser tests for stateful panel behavior

### `browser/components/`
Inspect for browser-facing panel and sidebar precedents, especially focus behavior, empty states, and current visual conventions.

### `toolkit/components/`
Inspect for shared widgets, accessibility precedents, and reusable structure or styling patterns if the refresh introduces new control groupings.

### `testing/`
Use as a fallback for harness patterns, shared helpers, snapshots, or test utilities relevant to browser/UI verification.

## File selection heuristic
Start in `devtools/client/`. Expand into the other anchors only when:
- the mockup implies a pattern already used elsewhere
- a shared component already exists
- styling or accessibility precedent is needed
- tests require shared helpers or conventions

## Review checklist for candidate files
- component structure
- states and affordances
- localization wiring
- stylesheet conventions
- existing tests and QA selectors
