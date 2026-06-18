## 2025-05-14 - [Set-based Deduplication & Memoization]
**Learning:** Replacing O(n²) duplicate checks with O(n) Sets and memoizing them with `useMemo` provides a massive performance boost for text parsing tasks (96% improvement in benchmarks).
**Action:** Always prefer Sets for deduplication in high-frequency paths and memoize expensive parsing logic that depends on large text state.

## 2025-05-14 - [Case-insensitive Set Lookups]
**Learning:** When moving from inline array filtering to static Set lookups, it's easy to lose case-insensitivity if the lookup key isn't explicitly normalized.
**Action:** Always lowercase strings before performing `.has()` on a Set of forbidden items to maintain filtering robustness.
