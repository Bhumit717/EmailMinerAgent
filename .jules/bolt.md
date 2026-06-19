## 2025-05-15 - Optimizing Large List Deduplication in React
**Learning:** Using `filter` + `findIndex` for case-insensitive deduplication results in O(n²) complexity, which causes severe UI freezing on inputs larger than 1000 items (multi-second delays). Additionally, running this logic on every render (e.g., triggered by a timer interval) compound the performance issue.
**Action:** Always use a `Set` for O(n) deduplication and wrap expensive parsing logic in `useMemo` when it depends on large text inputs. Move parsing functions outside the component to prevent re-creation and ensure they remain pure.

## 2025-05-15 - regex pass optimization
**Learning:** Running multiple global regex executions (`exec` in a loop) over the same large text block is significantly slower than using a single consolidated regex with `matchAll`. Re-allocating exclusion lists (arrays) inside extraction loops also adds measurable GC pressure.
**Action:** Use `matchAll` with a single optimized regex and store static exclusion data in a `Set` outside the function scope for O(1) lookups.
