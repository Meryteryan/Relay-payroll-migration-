# Relay Phase 4 — benchmark protocol (candidate v1)

**Status:** preregistration draft; dataset authored and consistency checked December 22, 2026. No benchmark runs, model scores, human timings or business impact measured yet.

## Research question

Does the frozen Relay v0.2 hybrid strategy (rules followed by metadata-only AI for unresolved fields) reduce active human effort compared with the same rules and a human reviewer, without lowering final correctness or weakening deterministic safety gates? Manual mapping is a secondary comparator. This is a narrow fictional-file preflight experiment, not a provider migration or claim about competitors.

## Candidate material and freeze gate

- [Participant case pack](../../../benchmark-case-pack.html) — download and open offline, choose an assigned opaque ID, then download the matching CSV and envelope JSON. The participant pack has no answer key.
- [Candidate inputs](../../../fixtures/benchmark-v1/cases.json), [hash manifest](../../../fixtures/benchmark-v1/manifest.json), [author-side answer key](../../../fixtures/benchmark-v1/reference/author-labels.json) (reviewer only — do not open if performing blind timed trials).
- 12 distinct synthetic schema families, two different ledgers per family, 24 total candidate inputs, 12 clean and 12 intentionally problematic. Each layout differs from the exact 12 Phase 3 developer fixtures. The cases are authored against the known v0.2 contract and pre-screened with the core. They are *not* external or truly independent held-out data.
- Author-specified labels are not independent human ground truth. Have a human reviewer who will not be the timed participant inspect each case's definitions, control roster and seeded defect, confirm or correct intended mappings, abstentions, non-target dispositions, expected blocking findings and status, and record review decisions. Use a payroll specialist if available; no external participant is required to contribute real records.
- Only after that review, freeze the accepted file hashes, label version, core/prompt/build hash, model identifiers, timing protocol, assignments, metrics and exclusions. Keep the 12 Phase 3 development fixtures out of the measured result. Freeze a new version if labels or fixtures change; retain the old version. Judge initial pre-screened material as an exploratory internal benchmark; add fresh independently authored families for stronger claims. Do not modify rules or prompts in response to test outcomes and then rescore the same cases as unseen.
- Remaining automated browser/post-fix visual QA: [#6](https://github.com/Meryteryan/Relay-payroll-migration-/issues/6). Verify patched UI and file downloads before timed browser measurement. The case-pack HTML is also new and not yet visually tested.

## Methods (same target definitions, controls and review gates)

| Arm | First mapping | Human review and validation |
| --- | --- | --- |
| A — manual | Load source files then **Clear mappings**. Human selects target headers from the manifest; no model or rules rerun. Because this build initially displays aliases, shield the initial mapping table (or use a separate manual-only view before timed trials). If exposed, flag contamination or exclude from blinded comparison. | Record first human selection before checking amounts; review/dispose unused fields; confirm only supported meanings; run deterministic assessment; correct/retest or block. |
| B — rules | Load the same source/envelope; keep unedited frozen alias/fuzzy rule proposals. Save the first mapping before reviewer corrections. | Human resolves remaining targets and reviews, then same gates and checks. |
| C — hybrid | Start with identical B proposals. Generate the frozen prompt only on unresolved targets. In a fresh model conversation with no labels, data rows, control values, project history or other case answers, send only the generated metadata. No mock response. Keep exact prompt, raw JSON, accepted/rejected status and effective first-pass mapping. If already fully mapped, skip model call and record that fact; no unnecessary clearing. | Human resolves remaining targets, verifies all meanings and performs identical validation. No invented values or forced completion. |

All arms receive the same information (schema and scope metadata, source/controls for human checking). Model receives only metadata. Cases rejected before mapping still count toward readiness/blocking and process time but not mapping denominators. Do not force attestations if evidence or semantics are unclear. Log actual terminal state, including unresolved/blocked or abandoned, not just successful outputs. Keep diagnostic/normalized JSON if available; do not conflate a user click with an independent assessment of evidence.

## Assignment and timing

Preferred: at least three independent reviewers using counterbalanced arm sequences. Each case appears in all arms, each reviewer sees at most one variant of a family in a session, and assignment is balanced by family, case type and method; use additional reviewers/sessions if required to satisfy this. For the paired gate use matched case observations and report reviewer and order effects; do not treat one case's repeated model calls as independent families. If only one reviewer is available, use an exploratory **12-case** run with one variant per family, four cases per arm and two clean/two blocked per arm where feasible, assigned by an evaluator before the session without exposing outcomes; no reuse of a family across timed arms, no paired causal time-savings claim. Do not have the label reviewer time the same cases. Practice on Phase 3 development cases only.

Record active human seconds (read, map, clarify, copy/paste, review, correct, rerun, confirm/export), model waiting seconds, other waiting seconds and total elapsed seconds. Keep the timer running during waiting for elapsed; pause active timer only during measured idle/waiting. Log initial setup/training separately; apply the same start/end policy to each arm. End at a final ready/blocked decision and saved packet or documented inability to proceed. For interrupted trials log the interruption, not a guessed time; no measured time if a prior attempt or learning contaminated it. No synthetic human timings.

Record reviewer code and role, arm, case ID, run order, variant, timestamps/seconds, pre-review mapping, corrections, disposition, final status/packet, source/manifest/control hashes, model label/exact version (if unavailable mark unknown), prompt/response SHA and raw text, repeat number, latency and cost only when available, true seeded blockers, unexpected findings, and process deviations. Maintain only fictional material. Prefer three fresh model-only mapping repeats per applicable case *separate from* human timing and report variance. The first valid result is not permission to discard invalid prior responses.

## Analysis rules (before outcomes)

- First-pass mapping precision = correct non-null proposals / all non-null proposals. Recall = correctly proposed resolvable targets / all resolvable applicable targets; wrong non-null mapping to a resolvable target counts as both FP and FN. Correct abstention = unresolved gold targets left null / all unresolved gold targets; optimistic guess is FP. Report per arm, family and raw counts; N/A for zero denominator. For C report raw rejected responses separately and score the *effective* pre-review mapping after validator/fallback. Use the same canonical values and no manual corrections in first-pass scores.
- Measure final reviewed mapping correctness on all applicable cases, final readiness, critical false passes (READY on expected blocked case), clean false blocks (BLOCKED/unresolved on ready-capable case after prescribed review), supported seeded-exception recall using unique predeclared code+employee/field/line discriminators. For unresolved targets match actual recorded null plus unresolved blocker; do not credit an unrelated blocked status. Track genuinely unsupported input rejection separately; do not pretend every downstream check ran. Distinguish legitimate cascading findings from false alarms; adjudicate unexpected codes before unblinding arm labels if possible. Record all deviations.
- Primary comparison: median paired active-human reduction (B-C)/B for B>0 with paired, comparable runs, alongside raw durations, absolute seconds, sample size and dispersion. Pre-existing proposed gate = at least 25% median reduction, equal/better final correctness, zero critical false passes, all applicable critical seeds detected, all supported clean cases ready after review. Use median across case pairs, not pooled time ratios. Single-reviewer disjoint design reports descriptive arm times, cannot satisfy paired gate. No general production confidence from finite synthetic tests.
- Business case only after measured labor: use measured active time within this specific scope; multiply by separately documented hypothetical volume and loaded hourly labor assumptions, account for setup/support/review/correction and model cost when known. Do not infer payroll accuracy, customer conversions, implementation savings or ROI for Warp or any company.

## Candidate fixture consistency results (not performance metrics)

Author-side validation used the **specified reference mappings**, not manual participants, rules, nor a live model. 24 cases across 12 families; 12 intended ready and 12 intended blocked; all 16 predeclared seed signatures present with the oracle mapping; 23 envelopes structurally valid and one deliberately unsupported granularity refused. Exact file hashes validated; 39 existing Node tests passed. The initial clean fixture wording “No reimbursements or noncash” tripped the conservative veto; candidate definitions were rewritten to explicit exclusion language before freezing. This makes this set engine-informed and potentially favorable to the engine; retain the observed limitation and test natural alternative wording on independent future families. The candidate pack HTML script/CSP and absent answer-key fields were statically checked; browser usage not yet observed.

These observations verify candidate construction, not comparative method performance. Full 16 scenarios from Phase 2 are not all independently benchmarked here: adversarial model JSON, stale approval, same-source controls and other supported/unsupported variations should remain separate safety tests, including earlier development regressions. No results yet for the research hypothesis.

Run from repository root:
```sh
node fixtures/benchmark-v1/generate.cjs
node fixtures/benchmark-v1/validate-candidates.cjs
node --test tests/*.test.cjs
```
During freeze, do not regenerate over reviewed or amended labels; use a new version directory for changes.
