# Implementation Handoff

## Scope
Use the pinned repo root at commit `2942f10e7c57859100129234e52741fcddf998be`.

Primary source anchors:
- `browser/components/`
- `toolkit/components/`
- `devtools/client/`
- `testing/`

Primary implementation target is expected to be devtools-adjacent UI under `devtools/client/`, with surrounding patterns and shared conventions validated against the other anchors.

## Scenario brief
Implement a devtools-adjacent panel refresh from a supplied mockup. The work should follow existing Firefox component patterns, accessibility requirements, localization practices, and stylesheet conventions. The goal is not to imitate the mockup loosely, but to land a Firefox-native version of it.

All operator inputs required to start are in the original prompt cell and the pinned repo link. No external ticket system or hidden asset is required to understand scope.

## Implementation principles
- Reuse existing component boundaries when possible instead of rebuilding structure from scratch.
- Preserve keyboard operability and visible focus behavior.
- Add or update Fluent strings instead of hardcoding user-facing copy.
- Follow existing naming patterns for classes, QA hooks, and component props.
- Prefer small CSS extensions and token-aligned styling over isolated one-off styling.
- Keep the refreshed panel visually aligned with surrounding Firefox DevTools UI.

## Likely workstreams
1. Identify the devtools-adjacent panel surface most aligned to the mockup.
2. Update structure or markup in the target panel component.
3. Add or revise CSS classes in the associated stylesheet area.
4. Add or revise Fluent strings in the matching `.ftl` file.
5. Add or update browser tests in the corresponding `test/browser` area.
6. Validate RTL, focus order, labels, empty states, and state-dependent rendering.

## Accessibility requirements
- Interactive controls must remain keyboard reachable.
- Labels must be programmatically associated.
- Icon-only controls must keep accessible names.
- Focus order must match visual order.
- State changes must remain understandable without relying on color alone.
- Spacing changes must not hide separators, labels, or affordances.
- Empty, disabled, loading, connected, and error states must remain legible.

## Styling constraints
- Match existing stylesheet conventions for the chosen panel.
- Preserve class naming patterns already present in nearby files.
- Avoid introducing a visually isolated design language.
- Respect compact spacing where current information density requires it.
- Keep selected, hovered, disabled, and warning states distinct.

## Localization requirements
- Put new user-facing strings in the appropriate Fluent file.
- Reuse existing message structure and attribute patterns where possible.
- Avoid text baked into JSX/DOM factories unless it is placeholder content wrapped by localization.

## Deliverable expectation
The operator should produce a change that looks refreshed, but still feels native to Firefox DevTools and passes review as a conventional repo change rather than a one-off redesign.
