# Phase 3 development verification — December 22, 2026

**Build:** Relay v0.2. Development verification, not Phase 4 benchmarking or independent security/compliance testing.

| Area | Result | Evidence |
| --- | --- | --- |
| Original baseline | 8/8 tests pass | `tests/validation.test.cjs` unchanged |
| New deterministic core | 28/28 tests pass | `tests/v02.test.cjs` |
| Generated offline artifact and UI handler regression | 3/3 tests pass | `tests/standalone.test.cjs`; DOM doubles, not a browser |
| Total | 39/39 passing | `node --test tests/*.test.cjs` |
| Development fixture envelopes | 12 structurally valid | Python Draft202012Validator and FormatChecker against Phase 2 contract; deliberate cross-record defects remain |
| Browser smoke and visual QA | Manual standalone smoke complete; automated and patched visual QA pending | Three cases, both downloads, and revoked approval observed. [Follow-up #6](https://github.com/Meryteryan/Relay-payroll-migration-/issues/6) |
| Actual model handoff | One successful development trial | [Observed model trial](phase-3-model-trial.md): 8/8 mappings, 14/14 keyed checks, 5/5 aggregates, 0 findings; exact model version unknown. No benchmark or measured general effectiveness. |
| Human labor and production behavior | Not tested | Phase 4 and practitioner research remain pending |

## Example: offsetting errors

The development offset case keeps aggregate gross, employee tax, employee deductions and net identical to the separately specified fictional controls. Employee SYN-001 gross and net are $100 too high; SYN-002 gross and net are $100 too low. Both simple cash equations still balance. The core identifies four employee-field mismatches, reports all five aggregate checks as matched, blocks normalized export, and emits a diagnostic. This demonstrates why aggregate-only checks are inadequate in this limited case.

### Observed standalone browser negative test — December 22, 2026

The operator loaded the `offset` fictional development fixture and confirmed all four attestations. The screenshot shows **Blocked**, the disabled normalized review download, all five aggregates matched, and four `ROW_MISMATCH` findings. The supplied [downloaded diagnostic JSON](evidence/2026-12-22-offset-diagnostic.json) records eight alias-rule mappings (no model involvement), 10/14 keyed comparisons matched, 5/5 aggregates matched, and four blocking findings, without normalized rows or provenance.

| Fictional employee | Gross: observed minus expected | Net: observed minus expected |
| --- | ---: | ---: |
| SYN-001 | +$100.00 | +$100.00 |
| SYN-002 | -$100.00 | -$100.00 |
| Aggregate difference | $0.00 | $0.00 |

Replayed the fixture using the UI's two-space envelope serialization, alias-rule mapping, recorded attestations and revision. All source/control and approval-binding hashes matched. The deterministic core itself returned BLOCKED with null normalized rows and provenance. Applying the UI's diagnostic serialization reproduced the downloaded packet byte-for-byte. Packet SHA-256: `96fa9b288b36cbbbe9cce9ee1c333c2b9a4ec4813d288fb22f72b6bdb2c497ad`. The result is a successful negative development test of the deterministic safeguards, not model error-detection evidence or proof of general payroll correctness.

## Completed manual standalone browser smoke — December 22, 2026

The clean known-headers case produced READY_FOR_REVIEW. The user supplied the [downloaded original fictional clean review packet](evidence/2026-12-22-clean-review.json). Its eight alias-rule mappings, 14/14 employee-keyed matches, 5/5 aggregate matches, 0 findings, two normalized fictional employees and four explicit attestations were verified. Replaying the fixture with UI serialization, rule mappings, the recorded revision and attestations reproduced the packet byte-for-byte, including input and approval hashes. SHA-256: `2bcee71ee6806d1a0cdb7e4a2c67d6f832911b27af24645eaea3e03e33f85ca3`.

The user then supplied a screenshot of the confirmation panel with all four attestations unchecked, **Not confirmed**, the confirmation action disabled and the assessment absent above the page footer. This verifies the observed revoked-approval UI state after the prior successful assessment. It does not independently prove that every individual checkbox or every mapping edit is covered in browser testing. Previously downloaded files cannot be recalled.

### Discovered UI feedback issue and fix

The revoked-approval screenshot still showed outdated green “Review was bound to the source, control and mapping hashes” feedback. The assessment/export was gone, but the old message could confuse an operator. Updated the shared invalidation handler to clear `reviewMessage`, rebuilt the standalone HTML and added a regression using the actual UI event handlers with minimal DOM doubles. It checks clean approval, unchecking an attestation, hidden assessment, disabled export/reconfirmation and cleared old text. All 39 Node tests pass. Added the corresponding assertions to the Playwright script; syntax checked, but the actual patched UI and automated browser suite have not yet been run in a real browser. [Track remaining browser QA (#6)](https://github.com/Meryteryan/Relay-payroll-migration-/issues/6).

Manual smoke demonstrated the substantive standalone workflows, including positive, negative and approval-revocation states. The project may move to Phase 4 synthetic benchmark design with the full browser automation/visual retest explicitly outstanding. No benchmark results or production validation are implied.

## Covered failure classes

Invalid/duplicate JSON and CSV headers; malformed/quoted CSV; wrong scope/date; missing/duplicate identity; internally inconsistent independent controls; wrong category values; malformed/excess precision/negative/overflow amounts; missing versus zero; incompatible gross/tax meanings; ambiguous or invented model proposals; explicit abstention; unused-column disposition; stale approval/hash binding; unsafe formulas and obvious sensitive headers. The synthetic-only guard and semantic veto rules are not comprehensive privacy or semantic guarantees.

## Remaining work

1. Run the supplied automated smoke script and visually retest the fixed feedback state where Chromium is available ([#6](https://github.com/Meryteryan/Relay-payroll-migration-/issues/6)). Core manual standalone smoke now complete.
2. Real metadata-only model trial completed for one known development case; [observations, packet, and replay](phase-3-model-trial.md) recorded. Exact model version not captured; record exact model identifier when available in future benchmark runs.
3. Create independent, frozen holdout families according to Phase 2 test plan. Keep these 12 development cases out of the benchmark.
4. Conduct counterbalanced human timing, measure precision, recall, abstention, false passes/false alarms, and report observed results; no fabricated timings or ROI.
5. Continue independent voluntary practitioner discovery in parallel. No outreach has been sent by Relay.

The project remains offline and synthetic only. No live provider, employee, tax, or payment data.
