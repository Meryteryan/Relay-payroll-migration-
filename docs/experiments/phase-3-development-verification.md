# Phase 3 development verification — December 22, 2026

**Build:** Relay v0.2. Development verification, not Phase 4 benchmarking or independent security/compliance testing.

| Area | Result | Evidence |
| --- | --- | --- |
| Original baseline | 8/8 tests pass | `tests/validation.test.cjs` unchanged |
| New deterministic core | 28/28 tests pass | `tests/v02.test.cjs` |
| Generated offline artifact | 2/2 tests pass | `tests/standalone.test.cjs` |
| Total | 38/38 passing | `node --test tests/*.test.cjs` |
| Development fixture envelopes | 12 structurally valid | Python Draft202012Validator and FormatChecker against Phase 2 contract; deliberate cross-record defects remain |
| Browser smoke and visual QA | Not run successfully | Local Chromium launcher pointed to a missing binary; reproducible script provided |
| AI effectiveness | Not tested | Strict metadata-only handoff protocol exercised using hand-authored mock JSON, no model API or live response |
| Human labor and production behavior | Not tested | Phase 4 and practitioner research remain pending |

## Example: offsetting errors

The development offset case keeps aggregate gross, employee tax, employee deductions and net identical to the separately specified fictional controls. Employee SYN-001 gross and net are $100 too high; SYN-002 gross and net are $100 too low. Both simple cash equations still balance. The core identifies four employee-field mismatches, reports all five aggregate checks as matched, blocks normalized export, and emits a diagnostic. This demonstrates why aggregate-only checks are inadequate in this limited case.

## Covered failure classes

Invalid/duplicate JSON and CSV headers; malformed/quoted CSV; wrong scope/date; missing/duplicate identity; internally inconsistent independent controls; wrong category values; malformed/excess precision/negative/overflow amounts; missing versus zero; incompatible gross/tax meanings; ambiguous or invented model proposals; explicit abstention; unused-column disposition; stale approval/hash binding; unsafe formulas and obvious sensitive headers. The synthetic-only guard and semantic veto rules are not comprehensive privacy or semantic guarantees.

## Remaining work

1. Open the standalone HTML in a browser and execute the supplied smoke test where Chromium is available; inspect layout and downloads.
2. Try a real model using only the fictional metadata prompt, record its version and validated response. Do not treat mock response as measured AI performance.
3. Create independent, frozen holdout families according to Phase 2 test plan. Keep these 12 development cases out of the benchmark.
4. Conduct counterbalanced human timing, measure precision, recall, abstention, false passes/false alarms, and report observed results; no fabricated timings or ROI.
5. Continue independent voluntary practitioner discovery in parallel. No outreach has been sent by Relay.

The project remains offline and synthetic only. No live provider, employee, tax, or payment data.
