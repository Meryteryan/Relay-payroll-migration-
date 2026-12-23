# Experiments & benchmark results

**Planned phase:** [#4](https://github.com/Meryteryan/Relay-payroll-migration-/issues/4); synthetic fixtures begin during Phase 2 and model evaluation starts after Phase 3.

## Pre-registered design

See [Phase 2 fixture and evaluation specification](../architecture/test-plan.md). It defines 16 proposed holdout families, equivalent manual/rules/hybrid comparisons, critical blockers and active-time measurements. The [fictional development example](../architecture/examples/clean-case.json) is not a holdout result.

## Baseline

The existing browser prototype and eight automated regression tests cover a simplified, synthetic year-to-date file workflow. This is evidence of the demo's tested logic, not evidence of production accuracy or labor savings.

## Experiment record template

- Experiment ID and date:
- Question / hypothesis:
- Fixture or holdout set and human-labeled ground truth:
- Manual, rule-based, and AI-assisted methods:
- Model/configuration and version, where applicable (no secrets):
- Procedure, including human review / corrections:
- Measurements and units:
- Incorrect mappings, abstentions, missed issues and false alarms:
- Reproducibility instructions:
- Limitations and next action:

## Planned measures

| Measure | Definition |
| --- | --- |
| Mapping precision | Correct proposed mappings / all proposed mappings |
| Correct abstention | Ambiguous cases correctly left unresolved / known ambiguous cases |
| Exception recall | Seeded blocking findings detected / known seeded blocking findings in supported checks |
| False alarms | Incorrectly flagged findings, reported with denominator |
| Control reconciliation | Matching independent controls / applicable controls |
| Human review time | Elapsed and active specialist time, including corrections and confirmations |

Use the same holdout examples across methods. Do not report synthetic outcomes as real payroll results, verified operational savings or production readiness.
