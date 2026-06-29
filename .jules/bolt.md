## 2025-05-14 - Optimized company parsing and statistics calculation in EmailExtractor

**Learning:** Using `filter` with `findIndex` for deduplication results in $O(n^2)$ complexity, which becomes a bottleneck with as few as 5,000 items (taking ~600ms). Switching to a `Set` for deduplication reduces this to $O(n)$ and brings the execution time down to ~5ms. Additionally, calculating multiple statistics by filtering the same array multiple times leads to redundant $O(n)$ passes; combining them into a single `reduce` pass with `useMemo` significantly improves render performance, especially when the list grows during high-concurrency processing.

**Action:** Always prefer `Set` for deduplication and `Map` for lookups in large data sets. Use `useMemo` to group multiple derivative statistics from a single array into a single $O(n)$ pass.
