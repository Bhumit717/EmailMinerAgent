# Bolt Performance Journal

## 2025-05-14 - Optimized parseCompanies and deduplication logic
**Learning:** Using `findIndex` for deduplication in large arrays leads to (n^2)$ complexity, causing noticeable UI lag (approx. 600ms for 5000 items). `Set` based deduplication is (n)$ and reduces this to ~5ms.
**Action:** Always prefer `Set` for deduplication and `useMemo` for expensive parsing logic in React components.
