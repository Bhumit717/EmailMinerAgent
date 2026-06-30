## 2025-05-14 - [O(n²) Deduplication in Render Path]
**Learning:** Using `array.findIndex` for deduplication within a function called during render (or as a derived state without memoization) creates a severe performance bottleneck that scales poorly ($O(n^2)$). For 10,000 items, this caused ~918ms delay per render.
**Action:** Always use `Set` for deduplication ($O(n)$) and wrap derived transformations in `useMemo` to ensure they only run when their source data changes, especially if the component has frequent updates like timers or progress bars.
