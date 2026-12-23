# Architecture — provider-neutral payroll preflight

**Phase 2 proposed design.** Build v0.2 as a local/offline browser workflow (plain JS modules, no backend, no API credentials) with an optional external model interaction on synthetic metadata only. Keep the existing index.html baseline unchanged until Phase 3. When mature, isolate pure deterministic core from UI; tests call the same functions. Do not use a model where an exact rule suffices.

## Data flow

```mermaid
flowchart TD
    A[Invented CSV + source manifest] --> B[Parse and validate source]
    C[Separately authored control document] --> D[Validate scope provenance roster and controls]
    B --> E[Deterministic alias and semantic candidates]
    E --> F{Unresolved fields?}
    F -->|Yes| G[Optional model suggests or abstains]
    F -->|No| H[Human confirms mapping and scope]
    G --> H
    H --> I[Strict normalization to canonical fields]
    D --> J[Keyed and aggregate reconciliation]
    I --> J
    J --> K{All critical gates satisfied?}
    K -->|No| L[Blocked: exception report only]
    K -->|Yes| M[Normalized review packet + audit trail]
```

Any earlier failed gate leads to BLOCKED, not further processing as if valid. Reopening a previous step or changing input invalidates downstream status. Always inspect exceptions, even when blocked; never initiate an external load.

## Components and trust boundaries

| Module | Inputs → outputs | Responsibility |
| --- | --- | --- |
| ingest | locally selected CSV + metadata → raw table + header references | RFC-style quoting, size/shape/encoding, no spreadsheet formulas execution; hash exact bytes |
| contract | envelope → structural findings | Required metadata, scope, enums, controlled limits |
| mapping/rules | exact headers + definitions → typed candidates | Frozen aliases + token/fuzzy similarity; no automatic acceptance of semantics |
| mapping/model adapter | **unresolved header labels + definitions only**, canonical dictionary → candidate response | Optional manual copy/paste JSON in Phase 3; no data rows, individual IDs, control values, provider login or tool calls; no keys in HTML |
| mapping/review | candidates + raw definitions → approved mapping or block | Show rationale, alternatives, unresolved items, unmapped/non-target disposition; full human confirmation |
| normalization | CSV + confirmed mapping → canonical rows, validation findings | Exact integer cents and strict v1 constraints; never impute |
| reconcile | canonical rows + independently staged controls → row/field and file results | Unique ID set equality, per-field/ID comparisons, control self-consistency, aggregate equality |
| report | findings + provenance → safe review packet | Immutable revision/hash, no export on critical block, escape untrusted strings; redact if invalid e.g. actual PII |
| UI/tests | user actions / synthetic fixtures → deterministic output | No external writes; test actual core functions |

## Model-assisted suggestion protocol

1. Start with a target dictionary and allowed exact source-header IDs. Match known aliases when compatible with the supplied definitions, unit and period. If a definition conflicts with a familiar label, abstain; do not let fuzzy or model overwrite.
2. For unresolved target fields, retrieve candidates with normalized tokens + edit distance and type/period/unit tags. Provide the model a bounded unresolved set and relevant source definitions (not employee rows), plus instruction to use only listed headings and null when insufficient or incompatible.
3. Prompt input explicitly delimits metadata as untrusted data; reject instructions embedded in labels/metadata. Ask for structured JSON proposal only: per unresolved target, exact listed header or null, rationale referencing supplied meaning, and clarification question when null. Do not use self-reported "confidence" as evidence. No calculations or data extraction by model.
4. Validate exact JSON shape, every expected target once, unique nullable headers, no unknown field/key/source and no collision with baseline mappings. Fail closed on parse error, invented fields, incompatible meanings, unsupported transformations, overlong output or unavailable model. Fallback to rules/manual, not fabricated model output.
5. Human verifies required mappings and dispositions using metadata; only confirmed semantics proceed. Explicit unresolved fields are blockers. Reviewer confirms control provenance and scope separately. Save hashes and revision of the exact inputs and mapping, and model/prompt version to reproduce the proposal.
6. Deterministic core validates cross-record invariants (see [risk and controls](risk-and-controls.md)) and creates diagnostic packet. Model is not part of final approval decision.

### Alternatives

- All rules: preferred for well-known formats; strong baseline must include fuzzy candidates and domain dictionary, not just exact string matching.
- All model: higher cost, variable outputs, unnecessary on known aliases; optional ablation only.
- Hybrid: selected hypothesis, unproven. Model calls only for ambiguous mappings, and if no sufficient definition, abstain.
- Direct connector: deferred; requires separate permission/coverage review and current docs; see [source feasibility](source-feasibility.md).

## Implementation order (Phase 3)

1. Preserve existing tests; implement manifest/control/mapping parser and validation in isolated modules.
2. Implement deterministic normalization, employee-keyed and aggregate comparison; prove offsetting errors block before AI.
3. Implement mapping engine with aliases + metadata/fuzzy candidates, human-review revision binding.
4. Add optional model suggestion import/export protocol; validate all JSON strictly; no live model integration until explicitly chosen.
5. Wire UI, diagnostic report, and blocked/ready-for-review export behavior; regression and synthetic holdout tests.
6. Run Phase 4 benchmark with model version locked and same review stages for every arm.

## Feasibility conclusion

Inputs, transformation and controls are bounded enough to implement locally; public documentation supports the conceptual fields and distinct payroll categories. We have not demonstrated the revised validation logic, the model's payroll-specific mapping quality or the availability of independent controls in actual migrations. If evidence is insufficient, the proper result is abstention or block. No production integration or verified ROI.
