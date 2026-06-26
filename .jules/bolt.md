## 2025-05-15 - [O(n²) Deduplication in Render Body]
**Learning:** Using `array.filter((item, index) => array.findIndex(...) === index)` for deduplication inside a React render body (or a function called by it) creates a massive performance bottleneck as the list size grows. This is especially problematic in text input components where it runs on every keystroke.
**Action:** Always use a `Set` for O(n) deduplication and wrap the parsing logic in `useMemo` when dealing with user-provided lists or frequent re-renders.

## 2025-05-15 - [Efficient Domain Extraction]
**Learning:** Using `email.split('@')[1]` for domain extraction in a hot loop (like filtering thousands of emails) is less efficient than `lastIndexOf('@')` and `substring()` because it allocates an unnecessary array.
**Action:** Prefer `substring` and `lastIndexOf` for string splitting in performance-critical loops.
