## 2025-05-15 - Optimizing Company Parsing Complexity
**Learning:** Found an O(n²) bottleneck in company deduplication using `filter` + `findIndex`. This caused the main thread to hang for ~7 seconds when processing 2000+ entries. Additionally, the parsing logic was executing on every render cycle.
**Action:** Use `Set` for O(n) deduplication of large string lists and wrap expensive text processing in `useMemo` to ensure it only runs when the source input changes. Always use quantifier notation in regex (e.g., `{3,}`) to avoid linting issues with literal spaces.
