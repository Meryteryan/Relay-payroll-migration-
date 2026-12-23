# Phase 3 development verification — December 22, 2026

**Build:** Relay v0.2. Development verification, not Phase 4 benchmarking or independent security/compliance testing.

| Area | Result | Evidence |
| --- | --- | --- |
| Original baseline | 8/8 tests pass | `tests/validation.test.cjs` unchanged |
| New deterministic core | 28/28 tests pass | `tests/v02.test.cjs` |
| Generated offline artifact | 2/2 tests pass | `tests/standalone.test.cjs` |
| Total | 38/38 passing | `node --test tests/*.test.cjs` |
| Development fixture envelopes | 12 structurally valid | Python Draft202012Validator and FormatChecker against Phase 2 contract; deliberate cross-record defects remain |
| Browser smoke and visual QA | Partial manual verification | User's standalone browser: actual JSON rejection/recovery, AI mapping, confirmation, assessment and normalized download verified; full automated smoke still unexecuted (local Chromium unavailable) |
| Actual model handoff | One successful development trial | [Observed model trial](phase-3-model-trial.md): 8/8 mappings, 14/14 keyed checks, 5/5 aggregates, 0 findings; exact model version unknown. No benchmark or measured general effectiveness. |
| Human labor and production behavior | Not tested | Phase 4 and practitioner research remain pending |

## Example: offsetting errors

The development offset case keeps aggregate gross, employee tax, employee deductions and net identical to the separately specified fictional controls. Employee SYN-001 gross and net are $100 too high; SYN-002 gross and net are $100 too low. Both simple cash equations still balance. The core identifies four employee-field mismatches, reports all five aggregate checks as matched, blocks normalized export, and emits a diagnostic. This demonstrates why aggregate-only checks are inadequate in this limited case.

## Covered failure classes

Invalid/duplicate JSON and CSV headers; malformed/quoted CSV; wrong scope/date; missing/duplicate identity; internally inconsistent independent controls; wrong category values; malformed/excess precision/negative/overflow amounts; missing versus zero; incompatible gross/tax meanings; ambiguous or invented model proposals; explicit abstention; unused-column disposition; stale approval/hash binding; unsafe formulas and obvious sensitive headers. The synthetic-only guard and semantic veto rules are not comprehensive privacy or semantic guarantees.

## Remaining work

1. Finish manual smoke coverage (offset block, stale approval, baseline clean case); run the supplied automated smoke script where Chromium is available. Standalone AI trial and normalized download observed.
2. Real metadata-only model trial completed for one known development case; [observations, packet, and replay](phase-3-model-trial.md) recorded. Exact model version not captured; record exact model identifier when available in future benchmark runs.
3. Create independent, frozen holdout families according to Phase 2 test plan. Keep these 12 development cases out of the benchmark.
4. Conduct counterbalanced human timing, measure precision, recall, abstention, false passes/false alarms, and report observed results; no fabricated timings or ROI.
5. Continue independent voluntary practitioner discovery in parallel. No outreach has been sent by Relay.

The project remains offline and synthetic only. No live provider, employee, tax, or payment data.
