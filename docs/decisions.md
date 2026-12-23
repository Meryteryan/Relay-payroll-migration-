# Relay decision log

Record consequential choices here, with the evidence and conditions that could change the decision.

| Date | Decision | Rationale | Revisit when |
| --- | --- | --- | --- |
| 2026-12-22 | Private repository; public sources and synthetic data only | Enables independent research without exposing employer-confidential or personal payroll information. | Project scope changes; privacy boundary remains unless explicitly and safely revised. |
| 2026-12-22 | Start with mapping and independent reconciliation, not end-to-end live migration | Narrow proof of concept; code checks values and humans resolve uncertainty. | Phase 1 evidence identifies a higher-value feasible bottleneck. |
| 2026-12-22 | Research before model integration | Establish evidence of a specific workflow gap before spending effort building. | Phase 1 completion gate is met. |
| 2026-12-22 | Reframe Phase 1 hypothesis as an independent preflight for unfamiliar structured exports, pending review | Public docs show automated transfer and reconciliation already exist; supported format limitations and review errors justify testing a narrower workflow. | After scope review and controlled benchmark; revise if specialist feedback or evidence contradicts it. See [research findings](research/bottleneck-prioritization.md). |
| 2026-12-22 | Keep a narrow, falsifiable benchmark; do not claim novel AI migration or an unmet market | Intuit and Integrate.io document overlapping capabilities; Dayforce documents payroll variance tooling. Cross-domain schema matching research supports testing, not proven payroll accuracy. Require keyed independent controls and a strong rules comparator; proposed 25% median active-time reduction is an experiment gate, not a result. See [deep dive](research/phase-1-deep-dive.md). | After scope approval, controlled evaluation and independent practitioner discovery; stop or narrow if existing tooling meets the need. |

| 2026-12-22 | Advance to technical design while practitioner discovery runs in parallel | Mery approved proceeding; independent interviews remain valuable and pending. Use the [discovery sprint](research/practitioner-discovery.md), not confidential employer sources. | Review after interviews or conflicting evidence. |
| 2026-12-22 | Define v0.2 as an offline synthetic CSV + explicit source metadata + independent keyed and aggregate controls | Provider access/coverage varies; exact declared scope and money semantics, no model on employee rows, and fail-closed review gates make a bounded experiment feasible. See [architecture](architecture/README.md). | Review contract before implementation; after timing and holdout tests, revise or stop. |

| 2026-12-22 | Implement v0.2 offline: preserve root prototype; use separate core and standalone HTML | Narrow experiment supports deterministic keyed and aggregate checks, metadata-only model proposal handoff, explicit attestations and fail-closed exports without live provider access. No AI performance claim; 38 development tests pass, UI smoke remains unverified. | Review browser smoke, actual model response and holdout benchmark. [MVP guide](../v02/README.md). |

| 2026-12-22 | Start Phase 4 with 12 new fictional schema families and paired clean/challenge candidates; separate participant inputs and author-side answer key | Same-author, engine-informed candidate data cannot be called independent human-labeled holdouts. Review labels and freeze hashes first; use an independent reviewer and separate timed participant when possible. [Protocol](experiments/phase-4/protocol.md). | After human label review, independent new families and browser readiness. |

## New decision template

- Date and identifier:
- Decision:
- Alternatives:
- Evidence / assumptions:
- Consequences and trade-offs:
- Revisit condition:
- Related issue / commit:
