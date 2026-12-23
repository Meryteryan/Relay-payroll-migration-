# Risk register and deterministic controls

**Proposed Phase 2 design; all controls require implementation and testing.** Severity is scenario-specific and qualitative; not observed prevalence.

| Risk | Severity | Detection / prevention | Output |
| --- | --- | --- | --- |
| Source/controls wrong year, dates, entity, population, currency, granularity or profile | Critical | Exact declared scope equality; real calendar date validation, Jan 1 start, snapshot cutoff; verify source evidence and reject unsupported modes | SCOPE_MISMATCH / UNSUPPORTED_SCOPE |
| Unknown, duplicate, contradictory source header or missing mapping | Critical | Required targets exactly once; known unique source headers; reject ambiguous definitions, duplicate normalized headers and conflicting dispositions | MAPPING_UNRESOLVED / INVALID_MAPPING |
| Source/header prompt injection | High | Treat source as untrusted inert text, metadata only; validate returned proposal and prohibit model tools/actions | INVALID_PROPOSAL; fallback/manual |
| Missing, duplicate, extra, shifted employee IDs | Critical | Exact synthetic ID validity, set equality and uniqueness on both sides; no names or fuzzy identity | ID_MISSING / ID_DUPLICATE / ID_EXTRA |
| Offset mismatches despite equal aggregate | Critical | Compare all eight fields on each expected ID, not only company totals; separate independent count/amount totals | ROW_MISMATCH |
| Control totals internally inconsistent | Critical | Independently supplied control file's row sums and count must equal separately supplied aggregate; no autofill | CONTROL_INCONSISTENT |
| Same-file derived or stale controls | Critical | Distinct source report/evidence provenance, explicit independent report and review confirmation, same scope; hashes bind exact evidence; cannot prove independence automatically | CONTROL_UNCONFIRMED |
| Invalid money representation or source amount blank | Critical | Strict decimal parser to integer cents; reject missing vs zero, negative/unsupported adjustments, overflow, unsupported currency/fraction | INVALID_MONEY |
| Wrong semantic wage/tax/deduction category | Critical | Definitions distinguish employee vs employer tax, taxable vs gross, deductions vs contributions; block ambiguity; never infer from value alone | SEMANTIC_UNRESOLVED |
| Unsupported gross-to-net components | Critical | Explicit simplified profile and scope, check integer identity only therein; no attempts to compute tax or infer hidden fields | UNSUPPORTED_PROFILE / NET_MISMATCH |
| Status/state/frequency mismatch | Critical in v1 | Frozen valid enums and exact match to independent keyed record | ROW_MISMATCH |
| Unreviewed or stale mapping | Critical | Approval tied to source/control/manifest/mapping hashes and revision; edits invalidate | APPROVAL_REQUIRED |
| Spreadsheet formula injection / display injection | High | Treat data as text; reject prohibited fields and formula-leading strings except valid numeric signs; JSON diagnostic by default; HTML textContent; if CSV later, escape cells safely | INPUT_REFUSED |
| Real sensitive records, credentials, names | Critical | Synthetic identifiers and declared fictional inputs only; do not request, send to model, save or log unexpected fields/data; refuse suspected real data | INPUT_REFUSED |
| Model outage, malformed or fabricated response | High | Schema allowlist, duplicate/collision checks, bounded payload, abstention and manual fallback; preserve raw synthetic model output with review | INVALID_PROPOSAL |
| User interprets "pass" as production readiness | Critical | Label only "Ready for review — synthetic checks passed"; block normalized export unless all gates satisfied; no tax or payroll execution | UI/report guard |

## Acceptance gate order

1. Parse file and manifest; reject malformed or out-of-scope input.
2. Independently validate controls and reviewer attestation; if absent/incomplete, no readiness status.
3. Require complete confirmed mapping (no unresolved relevant fields); reject unknown/reused source and inconsistent semantics.
4. Normalize all required values with strict finite limits; no silent blanks/zeros or type coercion.
5. Verify unique ID set equality; per-key metadata (state/status/frequency) and four money fields exactly; assert control self-consistency and full aggregate checks (count/gross/tax/deductions/net); if partial, deltas unavailable not zero.
6. Check each simplified cash identity, on both source and controls; verify exact nonnegative integer cents and safe aggregate arithmetic.
7. Verify approval revision/hashes still match; generate packet. Any critical block => exception report only, no normalized review export. Zero expected findings on clean test case after review.
8. Always log provenance + limitations. A match is consistency with independent supplied records, not assurance of legal correctness, payroll history completeness outside supplied controls, or correct real-world payroll.

## Explicit exclusions

Real employee/financial data, SSNs, bank/addresses, employer-confidential schemas, production/API access, authentication, tax rate or liability calculations, benefit/garnishment configuration, compliance advice, check-level import, payroll filing/funding, parallel calculation execution, workforce record updates. No model should manipulate, fabricate or write money fields. Public documentation may inform concepts; no cloning actual company schemas.

## Open risks

Independent controls may be difficult to obtain in real migrations; keyed comparison may shift rather than reduce effort. Synthetic coverage does not prove real-world generalization. No legal/privacy/security audit. Revisit only after practitioner discovery and controlled tests.
