## 2025-05-14 - [Company Parsing Optimization]
**Learning:** O(n²) deduplication in React render loops (e.g., using findIndex on every keystroke) causes severe UI jank as the list grows.
**Action:** Use a `Set` for O(n) deduplication and `useMemo` to shield the UI from expensive re-calculations. Move parsing logic outside the component to avoid shadowing state and unnecessary dependency tracking.
