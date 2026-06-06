# ⚡ Bolt's Performance Journal

## 2025-05-15 - Optimizing Regex and Deduplication Logic
**Learning:** Consolidating multiple regexes that overlap into a single `matchAll` call significantly reduces redundant processing time. Using a `Set` for domain exclusion lookups ($O(1)$ vs $O(n)$) and company deduplication ($O(n)$ vs $O(n^2)$) provides a measurable performance boost, especially for large inputs.
**Action:** Always prefer `String.prototype.matchAll` with a single optimized regex and `Set` for lookups to maximize performance in extraction services.
