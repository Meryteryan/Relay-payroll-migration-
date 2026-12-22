# Relay — Project roadmap

**Goal:** Determine whether AI-assisted field mapping and deterministic validation can reduce the effort of payroll migration without compromising correctness or human oversight.

**Current focus:** Phase 1 — public-source research documented; scope review pending. The [bottleneck analysis](docs/research/bottleneck-prioritization.md) recommends a provider-neutral payroll export preflight: reviewable schema mapping, independent controls and human-verified exception handling. The [Phase 1 deep dive](docs/research/phase-1-deep-dive.md) documents substantial competitive overlap, limitations of published labor figures, critical exception classes, and a proposed manual/rules/hybrid benchmark. Scope remains subject to approval; no unmet market or payroll-specific AI advantage is established. The original offline prototype and eight tests remain our baseline; no provider performance or labor savings have been independently verified.

## Phase tracker

| Phase | Suggested timing | Tracker | Completion gate |
| --- | --- | --- | --- |
| 1. Research & discovery | Days 1–3 | [#1](https://github.com/Meryteryan/Relay-payroll-migration-/issues/1) | Source-linked workflow and prioritized MVP scope |
| 2. Technical feasibility | Days 4–7 | [#2](https://github.com/Meryteryan/Relay-payroll-migration-/issues/2) | Reviewed architecture, schema, risk assessment and test plan |
| 3. Build MVP | Week 2 | [#3](https://github.com/Meryteryan/Relay-payroll-migration-/issues/3) | Reproducible synthetic-data agent and passing regression tests |
| 4. Benchmark & business case | Week 3 | [#4](https://github.com/Meryteryan/Relay-payroll-migration-/issues/4) | Reported results, limitations and next-step recommendation |

Timing is a proposed sequence, not a commitment. The [Issues tracker](https://github.com/Meryteryan/Relay-payroll-migration-/issues) is the source of truth for task-level status: check off work there, attach evidence in comments or commit links, and close a phase only when its completion gate is met.

## Project sections

| Section | Purpose |
| --- | --- |
| [Research](docs/research/README.md) | Competitor evidence, workflow maps, bottleneck analysis |
| [Architecture](docs/architecture/README.md) | Schema, controlled AI mapping, validation, review boundaries |
| [Experiments](docs/experiments/README.md) | Test fixtures, benchmarks, results and repeatable evaluations |
| [Decision log](docs/decisions.md) | Decisions, evidence, trade-offs and questions to resolve |
| [Research agent](docs/research-agent.md) | Investigation instructions, guardrails and original experiment plan |
| [Prototype](index.html) | Offline browser-based synthetic-data baseline |
| [Automated tests](tests/validation.test.cjs) | Deterministic validation regression checks |

## How we work

1. Work from the active phase issue; use its checklist to pick the next task.
2. Document findings in the appropriate section before changing scope. Include public source links, access dates, and what remains unknown.
3. Keep assumptions and architectural decisions in the decision log.
4. Commit changes with a clear message. Link commits and supporting evidence in the relevant issue and check off completed work.
5. Review completion criteria at the end of each phase. Close an issue only when the corresponding deliverable is ready, then move to the next phase.

## Success criteria

- Correct mappings against human-labeled synthetic examples, including appropriate abstentions.
- High recall of supported seeded errors and low false alarms.
- Exact employee-keyed and aggregate reconciliation with independently supplied controls; absent or mismatched critical controls must block export. Aggregate matches alone must not imply readiness.
- Documented human review effort and elapsed time including corrections.
- Evidence-backed business case; only claims supported by measurements are presented as measured, not forecasted.

## Non-negotiable boundaries

Use only publicly available authorized documentation and fictional data. Never include internal employer information, customer or employee records, proprietary export schemas, credentials, or actual payroll documents. Do not run payroll, make tax filings, access a live system, or claim production readiness. A model may suggest mappings but deterministic checks and human approval govern review.
