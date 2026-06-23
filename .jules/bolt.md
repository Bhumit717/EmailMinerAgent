## 2025-06-23 - Optimized Company List Parsing

**Learning:** Using `filter` combined with `findIndex` for deduplication results in $O(n^2)$ complexity, which significantly degrades performance as the input size grows (e.g., ~300ms for 5000 items).

**Action:** Always use a `Set` for deduplication to achieve $O(n)$ complexity and wrap expensive parsing logic in `useMemo` when used in React components to avoid redundant calculations during re-renders.
