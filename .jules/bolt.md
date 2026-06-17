## 2025-05-14 - Optimized Company Parsing and Email Extraction

**Learning:** Component-level parsing of large text inputs (e.g., `parseCompanies`) was a major bottleneck because the component re-renders every second due to an elapsed time timer. Memoizing this with `useMemo` and optimizing the deduplication algorithm from $O(n^2)$ to $O(n)$ using a `Set` reduced parsing time by ~96% (from ~8.2s to ~310ms for 2000 items over 100 iterations).

**Action:** Always memoize expensive parsing or aggregation logic that depends on large text inputs, especially if the component has frequent state updates like timers or progress bars. Use `Set` for deduplication instead of `array.filter(..., array.findIndex(...))`.
