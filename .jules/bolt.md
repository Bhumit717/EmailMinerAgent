## 2026-06-22 - Optimized Company Parsing and Email Extraction
**Learning:** (n^2)$ deduplication in UI components with frequent re-renders (like timers) can cause significant UI lag. Using `Set` and `useMemo` is essential for large datasets. Regex `matchAll` is comparable to `exec` loop in Bun, but `lastIndexOf` + `substring` is slightly faster than `split` for simple domain extraction.
**Action:** Always prefer `Set` for deduplication and `useMemo` for expensive calculations derived from state in React components.
