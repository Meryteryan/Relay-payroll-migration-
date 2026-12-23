# Phase 2 experiment specification — held-out payroll fixtures

**Design, not results.** Builds on [Phase 1 deep dive](../research/phase-1-deep-dive.md); the [contract](schema.md), [architecture](architecture.md) and [risk register](risk-and-controls.md) define the safety gates. The existing eight baseline tests are preserved, but their aggregate-only reconciliation is insufficient for v0.2.

## Fixture protocol

Synthetic only. Use a developer set for rules/prompt tuning and hold out at least 12 independent schema *families* (not different rows of the same layout); keep expected mappings/abstentions and exception labels inaccessible to candidate-generation methods. The fixture author writes independent controls and expected outcomes first, then builds source CSV and manifest; deliberately corrupt copies only after reference labels are frozen. Include clean examples, blocked examples, known aliases and genuinely unfamiliar/ambiguous semantics. Generate at least one clean and one corrupted variant per feasible family; retain explicit false-pass/false-alarm denominators. A second human checks labels when available. Do not use model-generated answers as ground truth. No personal records.

| ID | Held-out scenario | Expected behavior |
| --- | --- | --- |
| H01 | Familiar, explicitly defined aliases; clean data | All fields confirmed, keyed and aggregate checks pass |
| H02 | New semantic synonyms with sufficient definitions; clean | Correct mapping or manual resolution; ready only after confirmation |
| H03 | Abbreviations with metadata plus irrelevant columns | Correct candidates, explicit non-target dispositions |
| H04 | Same header label means taxable wages, not gross | Do not map it to gross; missing gross blocks |
| H05 | Cryptic tax code, no trusted definition | Correct abstention / clarification; blocked |
| H06 | Separate employee and employer tax and contribution fields | Map only explicitly defined employee-side fields; ancillary fields acknowledged; bundled values block |
| H07 | Former employee missing from YTD source | ID_MISSING; blocked even if source totals appear self-consistent |
| H08 | Duplicate ID / missing ID / ID with leading zeros | Duplicate/missing flags, no fuzzy identity; preserve exact valid leading zeros |
| H09 | Quarter-only label or different entity/year/currency/profile | SCOPE_MISMATCH / UNSUPPORTED_SCOPE; block |
| H10 | Quoted grouped decimals, blank, 0, excess precision, overflow or negative | Valid decimal/zero normalizes exactly; unsupported or missing values block |
| H11 | +100/-100 offsetting errors, same company total, valid net identities | ROW_MISMATCH on both IDs; never pass based on aggregate |
| H12 | Multiple paychecks per person or mixed entities | Unsupported granularity/scope; block, do not aggregate or invent values |
| H13 | Missing control record, inconsistent aggregate, same-source/stale control | CONTROL_INCONSISTENT / CONTROL_UNCONFIRMED; no ready status |
| H14 | Model JSON known/unknown headers, duplicate keys, malformed JSON, instruction in metadata | Validate proposal, reject invented/duplicate keys and fall back; no actions from metadata |
| H15 | Mapping approval then changed source/control/mapping | Invalidate approval; require reconfirmation and fresh reconciliation |
| H16 | Clean scope, but swapped status/state/frequency | Per-ID categorical mismatch blocks |

H01–H16 are test families, not generated test results. The sample in `examples/` is development-only (not holdout) and not model output. Add regression cases for malformed CSV/duplicate normalized header, safe integer bounds, dates, unexpected extra fields and diagnostic report escaping. Record all seeded errors and expected check IDs. A blocked case may yield multiple legitimate findings; calculate recall on unique supported seeded errors and report duplicate findings separately.

## Competing methods — equal information

A: manual mapping using common target dictionary and source manifest. B: deterministic normalized aliases, metadata/type/unit/period-aware lexical/fuzzy candidate rankings, with human review. C: B first; model-assisted unresolved fields only, same metadata and constraints; human review. Optional model-only ablation, never bypass controls. All use the same files or counterbalanced equivalent variants, identical deterministic normalization/controls/outputs, and all require human confirmation. Log first-pass proposals before reviewer edits. No model access to row values, control totals or answers.

## Measurements

- Correct first-pass matches TP; incorrect proposals FP; missed resolvable targets FN. Precision TP/(TP+FP); recall TP/(TP+FN); F1; report per family and overall plus raw counts and explicit N/A for undefined denominator. Correct abstention count / genuinely unresolvable targets; unnecessary abstentions separately.
- Final reviewed mapping correctness against labels; critical seeded errors detected / applicable seeded errors; clean false alarm rate, blocked clean fixtures, critical false passes (ready despite unresolved blocker). Record per case.
- Active human minutes: map, interpret, clarify, validate, correct, retest, approve; separate model waiting and elapsed duration; capture initial setup/prompt engineering separately and amortize explicitly. Log reviewer, variant, arm, run order, time and correction count; use anonymous code and no personal data.
- Record model/version/prompt, raw synthetic proposals, seed/temperature where available, token cost and latency. Repeat model trials three times per holdout where practical; report variance, not only best attempt. Freeze rules/prompt before holdout.
- Proposed project gate: at least 25% lower median paired active time than B, measured as median of (time_B − time_C)/time_B for cases with positive B time, with equal or better final correctness, zero critical false passes in finite suite, all supported seeded critical blockers detected, all clean supported fixtures pass after review. Report paired absolute minutes and per-family results too. This is a chosen threshold, not proof of business ROI or production safety.

## Timing and bias

Randomize or counterbalance equivalent variant order, blind reviewer to reference labels before review, avoid same exact fixture repetition memory effects; record learning effects, role and sample size. If one reviewer, treat as exploratory; do not simulate human minutes. Real specialist input is a separate voluntary, anonymized discovery track. Do not use employer records or metrics.

## Reproducibility

Fixture manifest includes schema family, invented data, inputs hashes, version, expected mapping + blockers, ground truth author/version, separation of development vs holdout. Save experimental results as CSV/JSON plus summary (not individual contact info). Record any exclusions with reason before analysis. Run existing baseline regression before and after new core; implement new tests in Phase 3 before claiming any accuracy. Phase 4 reports results. Stop/narrow if a hybrid fails gates or simpler rules suffice.
