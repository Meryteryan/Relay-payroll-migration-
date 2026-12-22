# Technical feasibility & architecture

**Planned phase:** [#2](https://github.com/Meryteryan/Relay-payroll-migration-/issues/2), after the research scope is approved.

Document the design, assumptions, and trade-offs in this section. The initial prototype is a baseline, not the definitive target architecture.

## Planned documents

- `schema.md`: fields, meanings, units, periods, constraints, required vs optional fields, unsupported scenarios
- `architecture.md`: source data → model-assisted mapping → human confirmation → deterministic checks → independent reconciliation → exception queue / review file
- `risk-and-controls.md`: data boundaries, ambiguity handling, review gates, traceability, and unsupported tasks
- `test-plan.md`: fixtures, expected outputs, acceptance criteria, regression strategy

## Engineering guardrails

- Only synthetic data and authorized public documentation.
- No real payroll or connections to an employer or customer system.
- The model suggests mappings and may abstain; it never invents missing amounts.
- Deterministic code makes the file-level assessment.
- Human confirmation and independent controls are required; passing a small experiment is not production approval.

## Open architecture questions

- Which source variety should be supported first?
- What semantics require a human or explicit source definition?
- Which checks are exact and which are outside the MVP?
- How will we reproduce and audit suggested mappings and validation findings?
