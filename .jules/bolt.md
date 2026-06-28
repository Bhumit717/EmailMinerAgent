## 2025-05-15 - [O(n^2) Deduplication Bottleneck]
**Learning:** Using `filter` + `findIndex` or `map` + `find` for deduplication leads to $O(n^2)$ complexity, which causes severe UI lag (hundreds of milliseconds) when processing 5,000+ items on every keystroke in React.
**Action:** Always use a `Set` or `Map` for deduplication to achieve $O(n)$ complexity. In React, wrap these expensive parsing operations in `useMemo` to prevent blocking the main thread during user input.
