# Source and integration feasibility

**Date:** 2026-12-22. Public documentation reviewed; no accounts accessed, credentials requested, integrations tested, or live data used. The synthetic CSV preflight is a decision, not a description of any provider's real import format.

## Provider evidence

| System | Public source | Documented capability | Limitation / v1 implication |
| --- | --- | --- | --- |
| Gusto | [Payroll journal/reporting](https://support.gusto.com/article/101334493100000/view-download-and-customize-reports-in-gusto-for-admins); [App Integrations payroll list](https://docs.gusto.com/app-integrations/reference/get-v1-companies-company_id-payrolls); [single payroll](https://docs.gusto.com/app-integrations/reference/get-v1-companies-company_id-payrolls-payroll_id) | Employee-filtered reports; payroll-read scope, list/detail, dates, pagination; calculated/processed details can include compensation and totals. | Default list covers a limited period and regular runs; off-cycle/external/reversal coverage and semantics must be checked. Access/version/plan not established. Use concepts only. |
| ADP RUN | [Payroll Output API](https://developers.adp.com/build/api-explorer/pr-offrg-run/pr-offrg-run-payroll-payroll-outputs-v1-payroll-outputs) | Permissioned OAuth payroll output retrieval for a pay run. | Product-specific permissions/entitlements; no access assumed; not a YTD history guarantee. |
| Rippling | [Developer getting started](https://developer.rippling.com/documentation/rest-api/guides/dev-getting-started); [reporting guide](https://developer.rippling.com/documentation/rippling-platform/reports/getting-started) | Permission-dependent employee/app reports and scoped APIs. | Public docs reviewed did not establish an accessible payroll-history endpoint or required export format for Relay. No employee-account access, internal documentation or employer credentials. |
| Deel | [Global Payroll API](https://developer.deel.com/api/global-payroll/introduction); [gross-to-net CSV](https://developer.deel.com/api/endpoints/reports/get-gp-report-gross-to-net-csv); [authentication](https://developer.deel.com/api/authentication) | Global payroll event results and gross-to-net report under read scope. | Global payroll endpoint does not prove U.S. SMB availability, historical coverage or destination compatibility. |
| Warp | [Migration guide](https://www.warp.co/migration-guide) | Rosters/reports, managed export and historical import and verification. | No public migration-specific endpoint/schema verified in reviewed material. Never infer internal tooling or use proprietary formats. |
| Finch (cross-provider infrastructure) | [Pay Statement](https://developer.tryfinch.com/api-reference/payroll/pay-statement); [sandbox comparison](https://support.tryfinch.com/articles/8148933505-finch-sandbox-general-best-practices) | Permissioned employee-level statements; provider and mock sandboxes; field coverage varies. | Plausible later mock evaluation if approved, not needed now. Normalized data can reduce schema-mapping need; actual coverage not verified. |

## Decision matrix

| Option | Feasibility now | Risk / dependency | Decision |
| --- | --- | --- | --- |
| Invented CSV + explicit metadata + separately authored control JSON | High | Need realistic synthetic examples; no real export fidelity | Build in Phase 3 |
| Mock provider adapter / Finch sandbox | Medium | Account terms, coverage, fixture limitations; scope approval | Optional later experiment only |
| Authorized direct read-only provider API | Low now | Access, provider-specific schema, permissions, historical completeness | Defer |
| PDF / OCR or write/import automation | Low now | Parsing ambiguity, credentials, external effects | Excluded |

A provider's documented API or export does not establish usable access, data completeness, or correct payroll semantics. If connectors are evaluated later, use employer-authorized, least-privilege read-only sandbox access, explicitly include all pay-run types and date basis, paginate, deduplicate, check corrections/reversals, record version and coverage, and distinguish missing from zero. No real accounts/data in Relay. API use is not required to test the mapping hypothesis.

Public sources accessed Dec 22, 2026. Technical contract is independent of providers and uses intentionally invented formats. Sources may change; reverify before any future integration.
