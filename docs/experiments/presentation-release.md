# Relay presentation demo — December 22, 2026

The private repository's standalone `relay-v02.html` has a refreshed presentation interface, without changing `v02/core.js` or the Phase 3 development fixtures.

- Three one-click demo cases: clean migration, hidden employee-level discrepancies and unfamiliar AI mapping.
- Live status, mapping, reconciliation and exception summaries; explicit input and independent evidence preview (long input previews truncated, original remains source of truth).
- Manual-only starting mode skips rule suggestions before render, disables rule rerun and hides the AI handoff; resetting mode invalidates any previous state. Supports an uncontaminated manual arm for future browser timing.
- Responsive layout, keyboard focus states, clear local synthetic-only notice; no external images, scripts, fonts or automatic model calls. Illustrative mock response explicitly labeled.
- Built-in examples only in the standalone file. Do not publicly distribute the private benchmark pack, reference labels, researcher notes, raw responses or full repository. If responsible for public hosting, publish only the single standalone file renamed `index.html`. The browser-visible code is public on such a site.

## Verification

40/40 Node tests pass including actual UI-handler regressions with DOM doubles (not live browser rendering). The standalone script and style hashes were rebuilt. Existing candidate construction validation still passes. The optional Playwright smoke script covers guided cases, invalidation, and manual mode; actual Chromium is absent from the execution environment. Real browser layout, upload and download testing must still be confirmed by the project owner. The user subsequently published the standalone presentation package on Netlify (see hosted verification below).

The prior Phase 3 original-browser observations remain valid for the earlier build; they are not post-refresh visual QA. Follow-up [#6](https://github.com/Meryteryan/Relay-payroll-migration-/issues/6) remains open. Before sharing, download the latest HTML, open in desktop browser, run the hidden-discrepancies case, review synthetic evidence, confirm scope/semantics and verify Blocked + normalized export disabled. Then try clean case and revoke a confirmation; stale assessment/export/message should disappear. Test the hosted URL again after any deployment.


## Hosted release and desktop browser verification — December 22, 2026

**Live URL:** [https://radiant-kangaroo-9884e8.netlify.app/](https://radiant-kangaroo-9884e8.netlify.app/) (public synthetic demo; this repository remains private). User manually uploaded the verified ZIP containing only `index.html` from implementation commit `959cbd0db7f074638069148f4dfaae0e87d74691`. ZIP SHA-256 `fd37033977bfe56422f40857fe209f51ce60ac2425ad05450e6ec15d8e27a415`. Packaged HTML SHA-256 `f991c470f7854f1b41bb0e3654ef6e97d63049ece4c71fad2e6550772c0fcbcb`. The publicly hosted page displayed the latest presentation interface; the actual remote response body was not independently hashed.

| Hosted desktop check | Observed |
| --- | --- |
| Landing page, guided cards and responsive-style desktop layout | Loaded; visually inspected at desktop size |
| Offset case | BLOCKED; 5/5 aggregate matches, 10/14 employee comparisons, four findings, export disabled |
| Clean case | READY_FOR_REVIEW; 14/14 employee comparisons, 5/5 aggregates, no findings, export enabled |
| Withdraw scope attestation | Assessment hidden, Not confirmed, export disabled, stale success message cleared |
| Manual-only mode | 0/8 mapped; all selectors empty, rule button disabled, model panel hidden |
| Unfamiliar case with illustrative mock | Prompt generated, 8/8 validated mock proposals, explicit review, 14/14 keyed comparisons, zero findings, READY_FOR_REVIEW |

Source and independent controls were visibly inspectable. No app-origin error was observed in the captured browser error log (separate browser-extension metadata errors appeared). This was a desktop cloud Chrome manual/locator-assisted check of the hosted standalone build, not the full automated Playwright suite. Actual hosted downloads, custom uploads, mobile view, exact remote file hash and modular build remain unverified; the Phase 3 original local downloaded packets were verified separately. The hosted model trial used only the built-in illustrative mock, not a live response or Phase 4 measurement.

Deployment is manual: future changes to GitHub do not automatically change the public site. To update, rebuild `relay-v02.html`, package only that file as `index.html`, deploy the new package on Netlify and recheck the URL. Do not deploy the private repository root, benchmark files or author-side labels. A future automatic deployment would require explicitly connecting the repository with an isolated publish directory and separate permission review.
