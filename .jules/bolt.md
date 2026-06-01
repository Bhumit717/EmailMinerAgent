## 2026-06-01 - Optimized Email Extraction
**Learning:** Replacing multiple regex passes with a single 'matchAll' and using a 'Set' for domain exclusions significantly reduces processing time for large text inputs. In this codebase, the comprehensive email regexes were largely redundant as the base regex already captured the required format.
**Action:** Always look for opportunities to combine regex patterns and use O(1) data structures like Sets for frequent lookups in performance-critical loops.
