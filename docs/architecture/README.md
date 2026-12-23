# Technical feasibility & architecture

**Completed design phase:** [#2](https://github.com/Meryteryan/Relay-payroll-migration-/issues/2). Technical design approved for Phase 3; see [MVP implementation and limitations](../../v02/README.md). Practitioner discovery runs in parallel.

## Design documents

- [Source feasibility](source-feasibility.md) — public API/export evidence and constraints
- [Canonical schema and contract](schema.md) — data definitions, units, metadata and normalization
- [Architecture](architecture.md) — model/rule candidates, human review, deterministic reconciliation and review packet
- [Risk register and controls](risk-and-controls.md) — mandatory blockers and unsupported scenarios
- [Test and benchmark plan](test-plan.md) — 16 held-out fixture families, manual/rules/hybrid comparison and success criteria
- [Machine-readable JSON Schema](contract.schema.json) and [fictional manifest](examples/clean-case.json) / [CSV](examples/clean-case.csv) — development example only

## Phase 2 design checks

December 22, 2026: Draft 2020-12 schema validated with Python jsonschema; clean example passed; negative tests (negative control amount and absent required currency) rejected; development CSV matched manually specified control roster and totals. The existing eight baseline Node tests were rerun and passed. **These checks validate a structural example and existing code, not the proposed v0.2 engine or AI mapping.** No new holdout fixtures or model performance tests have run. The baseline still uses aggregate control checks, not the proposed complete employee-keyed checks.

## Guardrails

Only fictional data and authorized public documentation. No live accounts or credentials. Model suggests or abstains; humans confirm semantics; deterministic validation/reconciliation governs readiness. Missing control provenance/semantics block. No live payroll, filing or production-readiness claims. See [source feasibility](source-feasibility.md) for limitations and [discovery plan](../research/practitioner-discovery.md) for research in parallel.

## Open questions

- Will practitioners confirm significant effort from unfamiliar exports and obtain independent controls?
- Does the contract represent enough plausible cases for a synthetic experiment?
- Will the hybrid distinguish ambiguous semantics and outperform a strong rules baseline?
- Which optional external model, if any, is suitable for synthetic metadata-only testing?

Phase 2 closed for the selected offline scope. Implementation verification and browser/model trial remain in Phase 3; Phase 4 benchmarks pending.
