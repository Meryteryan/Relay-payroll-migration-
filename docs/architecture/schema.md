# Canonical schema and data contract — Relay v0.2 design

**Status:** proposed Phase 2 contract (not deployed). See [machine-readable schema](contract.schema.json), [synthetic example manifest](examples/clean-case.json) and [synthetic CSV](examples/clean-case.csv). This format is Relay's own invention, not a provider template.

## Scope and unit of analysis

One fictional U.S. employing entity, USD, calendar-year-to-date from January 1 through one inclusive completed check-date cutoff, one summary row for every synthetic employee paid in that scope (including former employees). Single stable fictional employee identity; work state, pay frequency and status are metadata as of the agreed snapshot, not proof of jurisdiction or tax treatment. No contractors, PEO changes, multi-entity, rehire identity merges, multi-state history, off-cycle/void/reversal reconstruction, tax-filing responsibility, benefits setup, noncash compensation, reimbursements, employer-funded items mixed into employee amounts or outstanding corrections. A summarized report must explicitly declare the supported uncomplicated cash-only profile and coverage; do not infer it from plausible values. Reject scope mismatch rather than flattening a different report. Actual migration destinations may require much finer history.

## Three independent inputs

1. **Source CSV:** header row + 1–5,000 employee rows, max 100 columns, UTF-8, comma delimiter, conventional CSV quoting. No extra header rows, subtotal rows, merged cells or duplicate normalized headers. Synthetic IDs (SYN- followed by 3–8 digits) preserve leading zeros and are case sensitive; no names/SSNs/contact info. Preserve raw column names and original line/row reference.
2. **Source manifest:** declared scope (fictional entity ID, USD, calendar year, period start/end, inclusive check-date basis, snapshot type, uncomplicated cash profile), numeric representation, source report ID, and optional definition per exact header. Header descriptions are evidence for semantic mapping; missing descriptions are allowed, but ambiguity is not. Validate metadata against the file and controls. Compute the SHA-256 hash of the exact CSV bytes and bind it to the manifest and reviewed run (not a user-provided assertion).
3. **Independent control document:** same scope, separately authored evidence ID and provenance, distinct from source export; complete expected roster with eight canonical fields for each ID and separately supplied count and aggregate of all money fields. No controls derived from the uploaded source/mapped results. Compare control rows with stated aggregate; compare mapped rows with control rows; compare mapped aggregate with separately stated aggregate. If evidence independence cannot be established by reviewer, block. Distinct IDs/hashes are not proof of independence.

Manifest and control inputs in the example share an envelope for convenience; they must remain logically separate sources with provenance and reviewer attestation. The example CSV is fictional and the control values were independently specified as a hand-authored exercise; not actual observed payroll.

## Canonical employee row

| Field | Type / constraints | Exact meaning |
| --- | --- | --- |
| employee_id | string, SYN- + 3–8 digits, unique | Stable synthetic identifier, never inferred from names |
| employment_status | active or terminated | Known status at snapshot date; terminated workers included when paid in period |
| work_state | 50 U.S. postal state codes (DC supported too) | Declared single work state at snapshot, not residence or tax nexus |
| pay_frequency | weekly, biweekly, semimonthly, monthly | Declared pay schedule at snapshot |
| ytd_gross | integer cents, 0–1,000,000,000,000 | Total cash gross earnings paid in scoped check dates, before employee taxes/deductions; not taxable wage, employer cost or gross taxable compensation |
| ytd_employee_tax | same | Actual employee-side tax withheld in scope, all supported jurisdictions combined; not tax due, deposits, employer taxes, or estimated liability |
| ytd_deductions | same | Employee-side cash deductions other than taxes, for the same scope; not employer contributions or mixed totals |
| ytd_net | same | Actual take-home cash pay after these amounts; exclude reimbursements/noncash or other adjustments for v1 |

Amounts are exact nonnegative integer cents internally and in controls. CSV amount format is declared USD decimal (digits with optional decimal point and 1–2 decimals, optional validated US grouping commas in quoted fields); leading minus, parentheses negatives, exponent notation, blank, NaN, currencies other than USD, excess precision and invalid separators block. A negative total may be legitimate outside this narrow profile; we block instead of silently correcting. Convert decimal strings exactly, not floating-point arithmetic. Limit 1e12 cents per row; aggregate max 5e15 cents remains below JS safe integer bound when enforced; verify safe integers at every addition. Zero must be explicitly present. Trim surrounding whitespace from source values only where documented; never coerce empty to zero. Normalize status/pay-frequency via frozen explicit dictionary (case/spacing), state via uppercase valid code, ID via exact trimmed token and reject collisions.

For *this uncomplicated synthetic profile only*: gross − employee tax − employee deductions = net. No universal gross-to-net formula or tax calculation is implied. A true cash reconciliation with reimbursements, noncash, reversals, or other adjustments requires separate components and is unsupported. Employer taxes/contributions and separate tax bases are deliberately not canonical v1 money fields. If present as clearly defined separate ancillary columns, reviewer may explicitly mark non-target; if bundled into required values or meaningful unexplained components, block. Preserve column disposition (mapped, acknowledged out-of-scope, unresolved); never silently drop a relevant field.

## Scope metadata

`entity_id` is a fictional SYN-CO- code. `tax_year` is four digits; `period_start` is Jan 1 for that year; `period_end` is valid inclusive date of same year and no later than approved cutoff. `basis=check_date`, `currency=USD`, `granularity=employee_ytd_summary`, `population=all_paid_employees`, `profile=simple_cash_v1`. Manifest and controls must match exactly; no multi-entity ambiguity or mismatched report snapshot. Distinguish report creation timestamp from period coverage. Reviewer verifies scope and completeness from supplied evidence.

## Mapping object

For each of the eight keys, exactly one record with target, exact source header or null, method (manual/alias/fuzzy/model/abstain), rationale referring to provided definitions, evidence type and review status. A model proposal must not self-confirm, edit source/controls, transform amounts, create columns, or resolve an unsupported semantic distinction. Source header may be used once only. Mapping revision, reviewer confirmation, raw-input hash, source-manifest hash and control hash are recorded; changing any input invalidates approval and results.

### Output

A normalized review packet (not a payroll import) containing contract version, source and control scope/IDs/hashes, immutable confirmed mapping and disposition, normalized canonical rows only when all gates pass, raw vs canonical provenance, per-ID and aggregate expected/observed/delta (integer cents), structured exceptions and status. Always allow safe diagnostic report with synthetic values; suppress normalized-review export when blocked. Output status is one of BLOCKED, READY_FOR_REVIEW, never "payroll accurate" or "approved for go-live".

## Structural schema vs business checks

[`contract.schema.json`](contract.schema.json) validates the envelope shape, required fields, enums, IDs and ranges. It cannot validate date semantics, scope equality, exact CSV headers, duplicate IDs, unique mappings, control independence, numerical identities, source accuracy or approval binding. Those cross-record rules are mandatory deterministic logic in Phase 3. The example manifest + CSV demonstrate input shape only.
