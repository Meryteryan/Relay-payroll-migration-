# Relay presentation demo — December 22, 2026

The private repository's standalone `relay-v02.html` has a refreshed presentation interface, without changing `v02/core.js` or the Phase 3 development fixtures.

- Three one-click demo cases: clean migration, hidden employee-level discrepancies and unfamiliar AI mapping.
- Live status, mapping, reconciliation and exception summaries; explicit input and independent evidence preview (long input previews truncated, original remains source of truth).
- Manual-only starting mode skips rule suggestions before render, disables rule rerun and hides the AI handoff; resetting mode invalidates any previous state. Supports an uncontaminated manual arm for future browser timing.
- Responsive layout, keyboard focus states, clear local synthetic-only notice; no external images, scripts, fonts or automatic model calls. Illustrative mock response explicitly labeled.
- Built-in examples only in the standalone file. Do not publicly distribute the private benchmark pack, reference labels, researcher notes, raw responses or full repository. If responsible for public hosting, publish only the single standalone file renamed `index.html`. The browser-visible code is public on such a site.

## Verification

40/40 Node tests pass including actual UI-handler regressions with DOM doubles (not live browser rendering). The standalone script and style hashes were rebuilt. Existing candidate construction validation still passes. The optional Playwright smoke script covers guided cases, invalidation, and manual mode; actual Chromium is absent from the execution environment. Real browser layout, upload and download testing must still be confirmed by the project owner. No live site has been published.

The prior Phase 3 original-browser observations remain valid for the earlier build; they are not post-refresh visual QA. Follow-up [#6](https://github.com/Meryteryan/Relay-payroll-migration-/issues/6) remains open. Before sharing, download the latest HTML, open in desktop browser, run the hidden-discrepancies case, review synthetic evidence, confirm scope/semantics and verify Blocked + normalized export disabled. Then try clean case and revoke a confirmation; stale assessment/export/message should disappear. Test the hosted URL again after any deployment.
