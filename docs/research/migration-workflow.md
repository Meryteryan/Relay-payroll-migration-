# Migration workflow — where preflight fits

**Research date:** December 22, 2026. **Scope:** Conceptual U.S. employer switching payroll providers, especially mid-year, with explicit human and provider gates. This is a synthesized workflow, not instructions for an actual migration or the architecture of any company.

Migration is not just a data copy. It combines record transfer, configuration, continuity of payroll/tax/benefits, testing and coordinated launch. Sources: [Warp migration guide](https://www.warp.co/migration-guide), [Gusto migration checklist](https://gusto.com/resources/guides/switch-payroll-providers/checklist), [Deel switching guide](https://www.deel.com/blog/switching-payroll-companies/), [ADP RUN switching](https://www.adp.com/knowledge/products/run/implementation/switching-to-run), [G2 migration research](https://learn.g2.com/payroll-migration).

## End-to-end workflow

| Stage | Typical actors and input | Expected output / gate | Automation opportunity and boundary |
| --- | --- | --- | --- |
| 1. Discovery and scope | Employer's payroll, HR and finance owners; incoming implementation team; schedule, entities, locations, integrations, contractual dependencies | Cutover plan, responsibilities, required data inventory | Checklist drafts can assist; people agree dates and owners. |
| 2. Authorized extraction and inventory | Source-system administrator / authorized provider; roster, payroll journals/summary, payroll history, tax and benefits records | Complete, dated and versioned source inventory with authorization and provenance | Public authorized connectors and report ingestion may reduce exports; no live credentials or access in Relay. |
| 3. Determine semantics and map fields | Specialist; source headers/definitions, units, fiscal/calendar period, employee vs employer scope, destination schema | Mapping proposals with evidence and explicit ambiguity; human confirms | **Relay MVP**: use AI to propose mappings for synthetic unfamiliar reports; known aliases as baseline. |
| 4. Normalize and stage historical data | Specialist / deterministic transform; approved mappings and source rows | Canonical staging records, traceability to original data, period and IDs | **Relay MVP**: validated transform in code, preserve source details, fail closed for unsupported cases. Not a live import. |
| 5. Reconcile history and exception handling | Specialist; staged records plus separately sourced control evidence | Completeness, duplicate, format and balance checks; discrepancies and unresolved items listed | **Relay MVP**: deterministic checks, explainable exception queue and blocked status. A balanced total is not proof that every record or classification is right. |
| 6. Configure tax accounts, filing ownership and liabilities | Authorized employer, provider, tax specialist; records, account settings, authorizations and responsibilities | Agreed cutover of payments and reporting; specialist review of accounts/periods and unresolved issues | Future discovery only; no automated filing, registration, interpretation of obligations or transfer. |
| 7. Benefits, pay rules, integrations and funding | Payroll, HR, benefits/carrier, finance and provider; recurring policies, timekeeping, deductions, pay calendar, authorized integrations | Validated configuration, funding plan and transition arrangements | Potential structured comparison and checklists, but no live configuration or account change in Relay. |
| 8. Parallel calculation and readiness | Authorized specialists; identical approved inputs, historical context and configured systems | Compare results per person and line item; distinguish explainable differences from unresolved ones; sign-off | Later sandbox research only; a parallel test must not initiate duplicate payments. Relay cannot approve payroll. |
| 9. Cutover and first live run | Employer and new provider; approved final records, payment/filing ownership, employee communications | Controlled first live run; verified payments and reporting | Out of scope; people authorize actions and monitor. |
| 10. Monitor and retire old system | Employer and provider; reconciliation of first cycles and archival plan | Exceptions resolved; historical records remain accessible; old access ended when appropriate | Future reporting/monitoring idea only. No account cancellation or real operations. |

## Who performs the work?

Public vendor descriptions differ. Some ask customers to supply specific files and review results; some undertake the extraction and transfer using authorized connections. Warp advertises relatively low customer time versus more work handled by its team; Gusto provides a concrete upload/review path and ADP describes guided self-setup. Do not equate fewer customer clicks with less total specialist work. Sources: [Warp](https://www.warp.co/migration-guide), [Gusto transfer](https://support.gusto.com/article/241107121237530/payroll-transfer-automation-for-admins-and-gusto-pro-accountants), [ADP RUN](https://www.adp.com/knowledge/products/run/implementation/switching-to-run).

## What makes mid-year history hard?

Past payroll data carries forward into new-system calculations and reporting. Provider instructions distinguish historical-quarter reports from current-quarter check detail. Gusto's [previous payroll entry guide](https://support.gusto.com/article/100759043100000/enter-previous-payrolls-during-account-setup-for-admins) describes reviewing earnings, reimbursements, deductions, taxes and net pay. Its [tax-transition guide](https://support.gusto.com/article/250327190420853/Payroll-tax-responsibilities-when-switching-to-Gusto) explains the need to coordinate prior payments and filings. The [IRS third-party payroll guidance](https://www.irs.gov/businesses/small-businesses-self-employed/outsourcing-payroll-and-third-party-payers) notes employers generally retain federal employment-tax responsibilities when using third-party payers, with arrangements differing. This is why production decisions require qualified review; Relay does not provide tax/legal advice.

### Illustrative source/target differences (fictional)

| Source field | Candidate meaning | Required check |
| --- | --- | --- |
| Gross YTD | Historical gross earnings, or possibly taxable wages | Explicit definition; do not treat gross and taxable as equivalent. |
| Tax total | Withheld employee tax, employer tax, or combined amount | Disambiguate scope, exact currency/period; abstain if unclear. |
| State | Work state or residence state | Require the actual semantic definition; do not infer location from an ambiguous name. |
| Amount | Period-to-date or year-to-date | Require reporting period and as-of evidence; do not multiply or infer. |
| Previous net pay | Historic amount actually paid | Reconcile with independent source records; legitimate adjustments may need review. |

These are invented examples, not the field layouts of any provider.

## Relay's narrow preflight

```mermaid
flowchart TD
    A[Invented payroll export + source metadata] --> B[Inventory and propose field mappings]
    B --> C{Definitions and period clear?}
    C -- No --> D[Request clarification or abstain]
    C -- Yes --> E[Human mapping review]
    E --> F[Deterministic normalization and checks]
    G[Independent synthetic control report] --> F
    F --> H{All supported checks satisfied?}
    H -- No --> I[Blocked exception report]
    H -- Yes --> J[Review file ready]
    J --> K[Separate specialist and downstream checks]
```

The end of Relay's workflow is a review file, not live-payroll approval. Multiple checks should preserve the evidence supporting imported amounts. Exact reconciliation is necessary for supported like-for-like controls but does not certify the complete migration.
