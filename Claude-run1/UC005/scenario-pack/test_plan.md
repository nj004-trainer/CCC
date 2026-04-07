# Test Plan

## Minimum validation
- Panel renders without breaking surrounding layout.
- Refreshed structure matches intended information hierarchy.
- Keyboard navigation still reaches all interactive controls.
- Visible focus styling remains present.
- Selected, hover, disabled, loading, and error states remain distinguishable.
- Empty state messaging remains visible and understandable.
- New strings resolve from Fluent rather than hardcoded copy.

## Repo-aligned test targets
Use tests found under the anchored areas, prioritizing:
- `devtools/client/`
- `testing/`

## Suggested additions or updates
- update any selector-dependent tests if structure changes
- add assertions for new labels or state text
- add a focused browser test for the refreshed panel’s key visual/state behavior
- verify RTL if the surface already has RTL coverage expectations

## Manual checks
- tab through the panel
- verify focus ring visibility
- verify accessible names on icon or compact controls
- verify localized strings render correctly
- compare empty and populated states
