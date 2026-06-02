## 2025-05-14 - Optimized email extraction regex passes
**Learning:** Consolidating multiple regex patterns into a single pass using `matchAll` and replacing array lookups (`includes`) with `Set.has` provides a significant performance boost in string-heavy extraction tasks. In this case, it reduced execution time by ~28%.
**Action:** Always look for opportunities to reduce the number of scans over large text blocks and use O(1) data structures for lookups in hot paths.
