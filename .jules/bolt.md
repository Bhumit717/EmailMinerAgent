## 2026-06-05 - Optimized Email Extraction Performance
**Learning:** Using multiple regex patterns and repeated array filtering in a tight loop (like during high-concurrency email extraction) can become a significant bottleneck. `String.prototype.matchAll` with a single optimized regex and `Set` for domain lookups is measurably faster.
**Action:** Prefer `matchAll` and `Set` for high-frequency string processing tasks.
