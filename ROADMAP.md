# Relay — Project roadmap

**Goal:** Determine whether AI-assisted field mapping and deterministic validation can reduce the effort of payroll migration without compromising correctness or human oversight.

**Current focus:** Phase 4 — [benchmark protocol and 24 candidate cases](docs/experiments/phase-4/protocol.md) prepared; next independent human label review, fixture freeze and browser readiness, then run comparative trials. [Exploratory rules-only capture](docs/experiments/phase-4/exploratory/README.md) completed; three-case live model comparison pending. [Presentation release](docs/experiments/presentation-release.md) published as a [hosted synthetic demo](https://radiant-kangaroo-9884e8.netlify.app/); hosted desktop checks passed, full automated/upload/download QA outstanding. Do not infer time savings from the development trials. Phase 3 manual standalone smoke complete (AI mapping, clean case, offset blocking and revoked approval). 39/39 Node tests pass; full automated browser smoke and post-fix visual QA are tracked separately in [#6](https://github.com/Meryteryan/Relay-payroll-migration-/issues/6). [Standalone app](relay-v02.html) · [MVP instructions](v02/README.md) · [Development verification](docs/experiments/phase-3-development-verification.md) · [Observed model trial](docs/experiments/phase-3-model-trial.md). [Phase 2 architecture](docs/architecture/README.md) approved for development. [Practitioner discovery](docs/research/practitioner-discovery.md) continues in parallel; competing tools, real labor savings and market demand are unverified.

## Phase tracker

| Phase | Suggested timing | Tracker | Completion gate |
| --- | --- | --- | --- |
| 1. Research & discovery | Days 1–3 | [#1](https://github.com/Meryteryan/Relay-payroll-migration-/issues/1) | Source-linked workflow and prioritized MVP scope |
| 2. Technical feasibility | Days 4–7 | [#2](https://github.com/Meryteryan/Relay-payroll-migration-/issues/2) | Reviewed architecture, schema, risk assessment and test plan |
| 3. Build MVP | Week 2 | [#3](https://github.com/Meryteryan/Relay-payroll-migration-/issues/3) | Reproducible synthetic-data agent and passing regression tests |
| 4. Benchmark & business case | Week 3 | [#4](https://github.com/Meryteryan/Relay-payroll-migration-/issues/4) | Reported results, limitations and next-step recommendation |

Timing is a proposed sequence, not a commitment. The [Issues tracker](https://github.com/Meryteryan/Relay-payroll-migration-/issues) is the source of truth for task-level status: check off work there, attach evidence in comments or commit links, and close a phase only when its completion gate is met.

## Parallel research track

[Practitioner discovery (#5)](https://github.com/Meryteryan/Relay-payroll-migration-/issues/5): outreach, voluntary interviews and anonymized synthesis to challenge assumptions, without blocking synthetic design. No outreach has been sent.

## Project sections

| Section | Purpose |
| --- | --- |
| [Research](docs/research/README.md) | Competitor evidence, workflow maps, bottleneck analysis |
| [Architecture](docs/architecture/README.md) | Schema, controlled AI mapping, validation, review boundaries |
| [Experiments](docs/experiments/README.md) | Test fixtures, benchmarks, results and repeatable evaluations |
| [Decision log](docs/decisions.md) | Decisions, evidence, trade-offs and questions to resolve |
| [Research agent](docs/research-agent.md) | Investigation instructions, guardrails and original experiment plan |
| [Original prototype](index.html) | Offline browser-based baseline preserved |
| [Relay v0.2](relay-v02.html) | Standalone synthetic mapping and keyed reconciliation MVP |
| [MVP guide](v02/README.md) | Setup, safety boundaries and development verification |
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

Use only publicly available authorized documentation, fictional payroll data and consented anonymized non-sensitive practitioner observations. Never include internal employer information, customer or employee records, proprietary export schemas, credentials, or actual payroll documents. Do not run payroll, make tax filings, access a live system, or claim production readiness. A model may suggest mappings but deterministic checks and human approval govern review.
