## 2026-06-09 - O(n^2) deduplication in large list processing
**Learning:** Using `filter` with `findIndex` for case-insensitive deduplication creates an O(n^2) bottleneck that can hang the UI for lists as small as 10,000 items (taking ~16s).
**Action:** Always use a `Set` for O(n) deduplication and wrap heavy parsing logic in `useMemo` when integrated with React state that updates frequently (like progress bars).
