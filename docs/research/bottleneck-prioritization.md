# Bottleneck prioritization and MVP recommendation

**Date:** December 22, 2026. **Decision:** Recommend a narrow, provider-neutral payroll export preflight (Unfamiliar Report → Confirmed Mapping → Reconciled Review File), pending Phase 1 scope review.

## Deep-dive revision (December 22, 2026)

Read the [follow-up report](phase-1-deep-dive.md). Public documentation confirms AI migration with human review (Intuit), AI mapping plus validation and error reporting (Integrate.io), and automated payroll variance review (Dayforce). This materially weakens a novelty claim for the original MVP. Keep the narrow synthetic experiment, but test payroll-specific semantic abstention and independent employee-level plus aggregate reconciliation against a strong deterministic baseline. No readiness status on aggregate controls alone; missing/mismatched keyed controls are blockers. Priorities below are research judgments, not measured effort or market gaps. The follow-up test design supersedes earlier acceptance assumptions where they differ.

## What evidence says

1. Format specificity and manual corrections exist: the [Gusto transfer guide](https://support.gusto.com/article/241107121237530/payroll-transfer-automation-for-admins-and-gusto-pro-accountants) describes supported report pairs, invalid input failures, tax discrepancy review and unmatched source tax line items. It also advertises an average saved time per employee; Relay has not verified that claim.
2. Migration plus human verification already exists: [Warp](https://www.warp.co/migration-guide), [Workstream](https://www.workstream.us/product/payroll/full-service-setup) and [Bolto](https://www.bolto.com/switching) describe provider assistance, data transfer and specialist checks. We cannot infer these companies' internal workflows or level of automation.
3. Multiple source integration is a known product category: [Finch payroll API](https://www.tryfinch.com/product/payroll) advertises normalized payroll data across systems. Building another universal connector network before validating an unmet problem could duplicate existing infrastructure.
4. Buyer-side review feedback reported by [G2](https://learn.g2.com/payroll-migration) includes incomplete transfers, manual importing, changed pay rules and initial payment-calculation problems. These themes are qualitative; the study does not rank them by frequency or measure hours per migration stage.

## Ranking

**Method:** Qualitative assumptions for a first synthetic experiment; effort is an assessment of plausible repetitive workload, not measured time. Customer/provider both may perform a step; provider allocation differs by offering. Commercial relevance is a hypothesis, not demonstrated conversion or willingness to pay. Prioritize a repeatable, testable, bounded problem with verifiable outputs, while considering severe consequences of mistakes and mature alternatives. "High consequence" is an argument for review and control, never for autonomous execution.

| Priority for Relay | Candidate | Plausible manual effort (hypothesis) | Repeatability | Feasibility for synthetic MVP | Error consequence | Commercial relevance (hypothesis) | Evidence & rationale |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | Field semantics + format mapping for unfamiliar but structured payroll exports | Medium–High | High | High | High | High | Public format limitations and unmatched items documented; bounded mapping can be evaluated against human-labeled answers. Relevant even where extraction is solved. |
| 2 | Historical-data validation, independent controls, exception reporting | Medium–High | High | High | High | High | Documented review, mismatch handling and incomplete data risk; essential paired control for mapping. Code and human sign-off remain required. |
| 3 | Data inventory, missing-file detection and clarification | Medium | High | High | Medium–High | Medium–High | Specific reports, required information and multiple time periods create repeatable completeness checks. Good extension after initial schema. |
| 4 | Authorized cross-provider extraction | Potentially high | Medium | Low within current scope | High | High | Existing automated import, connectors and provider-led export products. Live access, consent, permissions and coverage are major dependencies. Avoid duplicating established integration products without evidence. |
| 5 | Pay-rule and benefits configuration comparison | Potentially high | Medium | Low–Medium | High | High | Complex semantics and external dependencies; requires broader schemas and specialist review. |
| 6 | Parallel gross-to-net comparison | Potentially high | Medium | Low this phase | High | High | Matching calculations and inputs is valuable but requires trustworthy payroll engines and complete context. Use only synthetic comparison later. |
| 7 | Tax agency/filing handoff, live cutover and first payroll | Potentially high | Variable | Low | Very high | High | Account authority, filing responsibility, funding and external systems make this inappropriate for current MVP. Checklists only. |

This ordering ranks suitability for Relay now, not industry-wide pain magnitude. No provider-specific labor, automation coverage or costs were independently established.

## Recommended MVP

**Persona hypothesis:** A payroll implementation specialist, payroll admin, or independent accountant reviewing unfamiliar exported payroll data before importing it elsewhere.

**Job:** When the source format differs from the destination's expected format, identify which fields can be safely mapped, quantify unsupported/missing data, and produce a review packet with every unresolved discrepancy visible.

**Scope:** An offline or controlled synthetic-data application for a fictional U.S. company switching mid-year; start with one row per employee and simplified year-to-date summaries. Support invented CSV schemas with clear and ambiguous headers, structured metadata, and independent control totals. Test against a rule-based baseline before adding real model integration. These are synthetic schemas, not provider import schemas.

**Workflow:**

- Inspect header names, source definitions, reporting period and units.
- Propose exact source-to-target mapping with a rationale and questions; use null/abstain for unsupported meanings.
- Specialist reviews all required field meanings, especially employee/employer tax and period/scope distinctions.
- Code transforms validated input and reconciles it against a separately authored control report. Do not compute the independent controls from the same input file.
- Generate an evidence-bearing review packet: mapping table, provenance, unresolved questions, row/field exceptions, observed vs independent control and blocked/ready-for-review status.
- Block review-file export on critical ambiguity or failed controls. Never initiate live payroll.

**Explicit exclusions:** PDF extraction/OCR, provider credentials or APIs, actual employee data, employer confidential data, tax calculations/filings, benefits configuration, resolving legal obligations, true check-by-check payroll history, production migration and go-live approval. Public format documentation may inform synthetic test cases, not real data ingestion.

## Why a narrow framing is stronger

Avoid claiming "we invented payroll migration automation." Public evidence refutes that. The testable innovation is whether an evidence-rich, provider-neutral preflight for unfamiliar structured reports reduces human review and correction time compared with manual interpretation and alias-only mapping while preserving blocking checks. Even this is a **hypothesis**, not a confirmed market gap; existing provider products may cover it.

## Test and acceptance plan for Phases 2–4

- Holdout: at least 12 independently labeled synthetic variants across fictional layouts, including misleading labels, missing required fields, duplicated mappings/IDs, wrong period, invalid amounts, negative adjustments, and independent control mismatch.
- Benchmark manual, rule-based and model-assisted (same holdout). Count review time and all corrections.
- Proposed threshold: at least 95% precision on proposed mappings; no incorrect critical mapping proceeds unreviewed. 100% critical ambiguous cases must abstain or be blocked until clarified. No claim of achieved reliability.
- Confirm all supported seeded blocking findings are detected and clean fixtures are not incorrectly blocked. Exact count and monetary controls where semantically comparable must match; incomplete/mismatched checks block.
- Track mapping time by method, accuracy, correct abstentions, error recall, false alarms and time until a review file is accepted. Report actual measured results only.
- Evaluate where no rule/model should decide: complex gross-to-net adjustments, actual federal/state/local payroll taxes, detailed taxable wage bases, special deductions, source data gaps. Keep excluded scenarios explicit and block unsupported inputs rather than silently approximating.

**Success:** A reproducibly measured improvement in review effort for the same set of safe, supported mappings—not the percentage of an end-to-end migration automated.

## Questions for a payroll specialist (ask publicly/with consent; no employer-confidential details)

1. Which tasks create the most active review time versus waiting on the customer or external agencies?
2. How often do source file layouts or missing reports trigger rework, after accounting for existing importer solutions?
3. What controls are checked before an import, and how are they independently sourced?
4. Are exceptions mostly field semantics, data quality, missing pay items, historical period coverage, or other configuration?
5. Which error classes should never be inferred? What information should a migration preflight provide to a specialist?
6. Who would use or buy this as a provider-neutral tool, and would a standalone review packet be useful?

No expert interviews have been performed. Proceed to Phase 2 after reviewing the recommendation, then measure the hypothesis; revise priority if evidence contradicts it.
