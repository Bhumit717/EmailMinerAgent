## 2026-06-04 - [Email Extraction Optimization]
**Learning:** Replacing multiple overlapping regex passes with `matchAll` and using `Set` for lookups significantly reduces O(n) overhead in text processing services.
**Action:** Always prefer single-pass extraction and O(1) lookups for filter lists in processing-heavy services.
