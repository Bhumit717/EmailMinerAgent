## 2024-05-16 - Email Extraction Optimization
**Learning:** In a high-throughput extraction service, using multiple redundant regexes and O(N) array lookups for domain filtering significantly impacts performance. A single optimized regex with `matchAll` combined with a `Set` for domain exclusion is measurably more efficient.
**Action:** Always prefer `Set` for domain or keyword exclusion lists and consolidate regex patterns to minimize passes over large text blobs.
