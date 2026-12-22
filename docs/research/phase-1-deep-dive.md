# Phase 1 deep dive — payroll migration effort, exceptions, and AI mapping

**Research date:** December 22, 2026  
**Scope:** U.S. payroll provider switches, especially smaller employers migrating mid-year. Public-source desk research only. This is a product discovery report, not tax advice, an independent competitor audit, measured labor study, or evidence of production readiness.

## Executive decision

**Continue a narrow benchmark, not a claim of an unmet market.** Three conclusions:

1. Historical data preparation has genuine, documented manual work. No defensible independent average for specialist preparation hours per U.S. SMB migration was found in the reviewed sources. Customer time, provider work, person-hours, elapsed time, and savings against a counterfactual are different measures.
2. The most consequential *in-scope* exception classes are wrong report scope/period, missing or duplicate employees, ambiguous wages/taxes/deductions, and mismatches that aggregate totals hide. Tax/benefits handoff and complex payroll configuration can be even harder but are separate workstreams. No public severity-by-frequency or resolution-time dataset establishes an industry ranking.
3. LLMs can outperform lexical similarity on some schema-matching datasets; they do not reliably resolve missing semantics and can increase verification overhead. AI-assisted payroll migration and generic AI mapping + validation already exist commercially. The proposed experiment should compare a strong rule-based solution with AI assistance on held-out, synthetic payroll-specific cases and measure **reviewed correctness and net human effort**, including error correction.

## 1. How much manual effort does data preparation require?

### What is known (and what is not)

| Source, type | Evidence | What can legitimately be inferred | Limitation |
| --- | --- | --- | --- |
| [Gusto transfer help](https://support.gusto.com/article/241107121237530/payroll-transfer-automation-for-admins-and-gusto-pro-accountants) — provider documentation/claim | 10 minutes saved per employee on average; limited source/report combinations and review still required. | Supported imports can remove repeated entry. | No published sampling method, before/after distribution, actor-specific timing, or remaining labor split. Savings, not total preparation time or Relay savings. |
| [Warp migration guide](https://www.warp.co/migration-guide) — provider claim | Customer typically spends under 2 hours; Warp handles over 40 hours of work; usual go-live in 1–2 weeks. | Managed migration shifts effort away from the buyer, and includes several workstreams. | The 40+ figure is not audited person-hours; includes tax, benefits, setup, verification and support, not just payroll data preparation. Automation vs human effort is unknown. |
| [G2 payroll migration report](https://learn.g2.com/payroll-migration) — review-platform observational analysis | Of 2,271 switchers reporting go-live, 47.0% reported under 1 month and 33.2% 1–3 months. In a separate subset of 1,734 switchers reporting implementation method, 75.1% were in-house, 21.6% vendor-led, 3.3% consultant-led. | Switching has substantial implementation coordination; burden can fall internally or externally. | Self-selected reviews; not a U.S. SMB time-and-motion study; elapsed time and ownership of overall implementation, not preparation hours or stage-specific labor. |
| [Capterra switching analysis](https://www.capterra.com/payroll-software/trending-topics/which-payroll-software-do-businesses-find-easiest-to-switch-to-from-another-payroll/) — review-platform synthesis | 3,929 verified reviews in its analysis; advisor call notes separately mention 43 implementation-failure calls and 27 difficult-migration calls. | Migration friction is reported independently of a provider's marketing. | Counts lack the denominator for the advisor calls and may overlap; cannot estimate incidence, time, or employer size-specific risk. |
| [Intuit payroll switching instructions](https://quickbooks.intuit.com/learn-support/en-us/help-article/journal-posting/switch-quickbooks-workforce-adp-gusto/L8djZk1E4_US_en_US) — provider documentation, updated Dec 16 | Imports usually ready for review within a few hours; complex histories may take longer; expert review and customer confirmation follow. | Extraction and review remain distinct even when AI is used. | Elapsed import time not hands-on time, not independently measured. |
| [TAP Paycor historical transfer case](https://tapinnov.com/success/paycor-migrates-5000000-documents/) — supplier case study | Reports processing 5 million historical pay records and flagging unmatched records. Claimed ~416,000 hours saved is grounded in 5 minutes per document assumed manual handling. | Bulk migration can benefit from automation at scale. | Counterfactual estimate, not observed before/after labor. Massive historical archive transfer is not SMB YTD conversion. Exclude from SMB estimates. |

### Concrete sources of prep work

The Gusto transfer guide documents separate source files, filter/date requirements, terminated-employee inclusion, and retry flows when formats or content are wrong. Certain ADP employee reports may omit employees separated in earlier quarters; some Paychex onboarding flows require individual profiles to be combined. The guide's summary format table and individual instructions are not perfectly consistent, another reason to avoid presenting an exact unsupported compatibility claim. [Xero US historical payroll instructions](https://central.xero.com/0/article/Transfer-past-earnings-from-your-previous-payroll-system-US) require completed-quarter summaries plus individual current-quarter paystubs, covering previously paid former employees. Requirements vary by destination; a single YTD CSV is not sufficient for every real migration.

Work buckets to measure:

| Bucket | Customer effort | Implementation specialist effort | Scaling driver |
| --- | --- | --- | --- |
| Inventory and export | Authorize access, locate correct records, confirm dates and companies | Determine requirements, request missing inputs | Source system, files, quarters, jurisdictions |
| Shape and semantics | Explain custom codes or unclear definitions | Parse and map headers, annotate transformations, confirm meaning | Number of novel fields, custom items, formats |
| Coverage and cleaning | Clarify former employees or source corrections | Resolve duplicates, normalize keys and amounts, identify missing reports | Headcount, employment episodes, export defects |
| Reconciliation | Validate authoritative figures / approve correction | Investigate item/employee/period variances, rerun validation | Exception count, severity, independence of controls |
| Handoff and rework | Answer requests, approve final packet | Prepare review evidence, document unresolved cases and repeat on corrected files | Back-and-forth cycles and change frequency |

All are plausible tasks supported by the documented workflows, not measured allocations for any provider. Provider and customer can share or switch ownership.

### Quantitative anchors, not a forecast

If the Gusto claim were proportional to headcount, the arithmetic equivalent would be:

| Employees | 10 minutes × employees |
| ---: | ---: |
| 25 | 4 h 10 min |
| 50 | 8 h 20 min |
| 100 | 16 h 40 min |

These are extrapolations of Gusto's claimed savings on supported imports, not estimates of normal migration labor, specialist time, Warp savings, or Relay's addressable workload. Real scaling may be nonlinear: schema mapping is often once per file, and per-employee investigation increases with exceptions. A fixed report setup cost and per-employee manual entry are different.

For Relay, instrument preparation time instead of extrapolating vendor figures:

`Active human prep = inventory + mapping + cleanup + validation + exception investigation + correction/review + handoff` (non-overlapping active intervals).

`Net time reduction = matched manual/rules baseline active minutes − AI-assisted active minutes`. Record customer and specialist time separately and sum person-minutes only if both actors are observed. Also track elapsed time, model waiting time, number of correction cycles, and one-time configuration/prompt work amortized over repeat migrations. Never count waiting for customer responses or machine runtime as human labor unless someone is actively attending to it.

**Conclusion:** Evidence supports manual effort worth testing; the amount for Relay's target segment is unresolved. A credible baseline needs timed, authorized synthetic exercises with reviewers and, when appropriate, independent opt-in practitioners describing general workflow without customer or employer-confidential information.

## 2. Which exceptions are most difficult?

### Evidence and ranking method

[Gusto's transfer help](https://support.gusto.com/article/241107121237530/payroll-transfer-automation-for-admins-and-gusto-pro-accountants) documents review of imported earnings, deductions and taxes, reported tax variances, and tax line items that fail to match a destination category. Its [migration checklist](https://gusto.com/resources/guides/switch-payroll-providers/checklist) identifies scope, configuration, registration, archival and initial-run risks. [G2's report](https://learn.g2.com/payroll-migration) identifies incomplete record transfers, manual work, pay-rule changes, tax and first-run problems in reviews. These sources establish that problems exist, not their precise frequency or typical resolution time.

Rank by **severity × difficulty of resolving with available evidence** (qualitative assessment); not observed frequency, financial loss or time. Resolvability matters: a malformed CSV is straightforward to flag; the meaning of a custom tax code may require original documentation or an authorized expert. Cases below are invented.

| Priority for testing | Exception / example | Why challenging | Relay action |
| --- | --- | --- | --- |
| Critical | Period or employer mismatch: quarter-only file labeled YTD, or two employing entities mixed | Values can look correct but relate to the wrong time/entity; later filings can be wrong | Explicit year/start/end, basis, entity and currency metadata; compare with independent scope; block mismatch, missing or unsupported scope |
| Critical | Employee coverage/identity: omitted former employee, duplicate ID, rehire ambiguity | Totals may conceal one person's missing amount or a swap; identity ambiguity cannot be inferred safely from names | Compare full roster of employees paid in the scoped period, unique stable synthetic IDs and per-ID totals; block unresolved identity or coverage |
| Critical | Taxable wage vs gross; employee tax vs employer tax; tax liability vs deposit | Similar labels describe different concepts. Incorrect interpretation can create plausible numeric totals | Demand explicit field definition; preserve separate concepts or mark unsupported; abstain/block rather than guessing |
| Critical | Deductions vs contributions, pre/post-tax distinctions, bundled amounts | Same number can carry distinct meaning; custom definitions and allocations may be absent | Preserve raw label/provenance; do not infer pretax treatment or split combined values; flag missing source definitions |
| Critical | Cross-employee offsetting errors | A +$100 error and -$100 error can cancel at company level | Independent keyed controls as well as aggregate totals; block any critical per-ID mismatch; if only aggregate controls exist, disclose limitation and block stronger readiness status |
| High | Mid-quarter history, missing off-cycle payments, reversals, voids, retro adjustments | Requires transaction-level completeness and timing, not just annual totals | Detect scope/structural incompatibility; decline check-level history in v1 rather than invent records |
| High | Numeric representation: thousands separators, parentheses negatives, cents vs dollars, blanks vs zero | Parseable-looking data can silently alter amounts | Deterministic strict parsing, explicit currency/units and rounding, reject malformed or ambiguous numeric formats |
| High, out of scope | Tax account/filing responsibility, PEO exit, multi-jurisdiction context | Requires legal/account authority and case-specific obligations | Checklist/escalation only; no filing decisions |
| High, out of scope | Pay rules, deductions setup, benefits, garnishments, parallel pay calculation | Configuration semantics and actual calculation/coverage cannot be reconstructed from history alone | No automatic setup, calculation, or go-live approval |

The [IRS W-2/W-3 instructions](https://www.irs.gov/instructions/iw2w3) distinguish federal taxable pay, Social Security wages and Medicare wages. Some deferred amounts are included for one tax base and excluded from another; therefore equating all wage fields is unsafe. [IRS Form 941 instructions](https://www.irs.gov/instructions/i941) concern quarterly reporting with distinct tax bases. Neither a quarterly company form nor an aggregate spreadsheet can establish correct individual YTD history. [IRS third-party payroll arrangements](https://www.irs.gov/businesses/small-businesses-self-employed/outsourcing-payroll-and-third-party-payers) explain that liability varies by arrangement and may remain with the employer. Relay will not advise on those obligations.

### Worked synthetic example

Imagine a fictional employee's record contains gross cash earnings of $50,000, explicitly defined federal taxable wages of $47,000, employee taxes of $8,000, employer taxes of $3,800, employee cash deductions of $3,000 and net pay of $39,000. In this intentionally simplified case there are no reimbursements, noncash items or other adjustments. A model must not map taxable wages to gross or employer taxes to employee withholding. If a separate statement contains per-employee gross $50,000 and employee taxes $8,000, compare these with the confirmed mapping and preserve the other categories. A company-total match alone cannot detect amounts assigned to the wrong people.

**Review gates:** verified mapping meaning + matching report scope + complete independently expected roster + keyed checks on all required values + independent aggregate controls + no critical missing fields. Use exact cents for the simplified fixture. Missing, incompatible or stale controls are blockers, not zeros. A reconciliation is evidence of consistency with the supplied independent source, not proof that the previous payroll was legally or economically correct.

## 3. Can AI-assisted mapping outperform traditional rules?

### Research results

| Study | Results | Interpretation |
| --- | --- | --- |
| [Parciak et al., 2024, Schema Matching with Large Language Models: an Experimental Study](https://arxiv.org/html/2407.11852v1), Table 2 | Nine health-domain datasets; mean of dataset median F1: n-gram baseline 0.335, GPT-3.5 individual-pair prompting 0.241, GPT-4 best mean task scope 0.580 (precision 0.53, recall 0.80). GPT-4 target-focused approach improved mean F1 by 0.245. | Semantics/context can improve matching vs a simple lexical baseline. A poorly framed prompt can underperform. Even the best mean was far from perfect. No payroll data, no timed human review, and no comparison with a tuned payroll alias library. |
| Same study, Tables 5–6 | Across 49 ground-truth correspondences, lexical method averaged 19 true matches among 77 proposed; GPT-4 target-focused scope averaged 38.4 among 84 proposed. | Candidate quality and review load are distinct; higher recall can increase the number of candidates to inspect. These counts are not measured human minutes. |
| [Liu et al., 2024, Magneto: Combining Small and Large Language Models for Schema Matching](https://arxiv.org/html/2412.08194v1), sections 6.2–6.4 | Hybrid candidate retrieval + LLM reranking evaluated on six datasets, including a difficult real biomedical benchmark and Valentine datasets; the authors report competitive accuracy relative to classical COMA/COMA++ and model baselines. Easier lexical datasets leave little room for improvement; header-only inputs performed poorly compared with richer representations. | Use domain metadata and a limited candidate set; easy known formats may not need AI. Results are benchmark-specific and some baselines may benefit from dataset exposure; no payroll-specific validation. |

No public, controlled head-to-head study measuring a payroll-specialist's verified migration accuracy and hands-on time with LLMs vs a strong payroll rules workflow was identified in this search. Therefore **the technical premise is plausible, the actual improvement is unknown**. F1 is not end-to-end migration accuracy or a promise that pay is correct.

### New competitive evidence — challenge our differentiation

| Existing product | Publicly described capability | Implication |
| --- | --- | --- |
| [Gusto transfer automation](https://support.gusto.com/article/241107121237530/payroll-transfer-automation-for-admins-and-gusto-pro-accountants) | Known-format import, tax discrepancy review, correction; mismatched tax lines can require support. | Strong known-format baseline already exists. |
| [Intuit Workforce switch guide](https://quickbooks.intuit.com/learn-support/en-us/help-article/journal-posting/switch-quickbooks-workforce-adp-gusto/L8djZk1E4_US_en_US) and [October 2026 product update](https://quickbooks.intuit.com/r/product-update/whats-new-quickbooks-online-october-2026/) | AI import of ADP/Gusto employee and YTD history, followed by expert exception review and customer confirmation; examples include duplicate deductions and tax edge cases. | Direct evidence that AI plus human review is already a payroll migration method. Scope depends on product/plan and report type. |
| [Integrate.io HCM migration](https://www.integrate.io/solutions/hcm-data-migration/) | Advertises AI-assisted mapping, deterministic approved data pipelines, row validation/error reports, reference-code matching and reusable conversion templates across HCMs. | Strong overlap with Relay's provider-neutral preflight concept; broad novelty claim is unjustified. Need a targeted, measurable payroll-specific advantage or stop. |
| [Dayforce Activate Payroll Comparison guide](https://help.dayforce.com/r/documents/Dayforce-Activate-User-s-Guide/Payroll-Comparison) | Documents automated comparison of legacy and new payroll values at employee and company level, variance records, ownership and testing status. | Reconciliation and exception management are not unique either; this is destination-specific parallel testing rather than the same historical CSV task. |

These are public descriptions, not hands-on product tests. We have no basis to claim competitors cannot do independent keyed controls, support a particular source or match Relay's proposed workflow. The narrower *experiment* is whether a lightweight, payroll-specific preflight with auditable abstention and independent checks can reduce review effort on **unfamiliar structured exports**. Market differentiation, willingness to pay and a Warp-specific need are still unverified.

## 4. Proposed experiment (Phase 2 design input; not results)

**Hypothesis:** Given the same source definitions and controls, a hybrid of deterministic aliases and AI suggestions for unresolved columns can reduce active review/correction time versus an alias + fuzzy + human workflow without introducing false passes.

### Equal-input comparison arms

- A. Manual review using a standard mapping worksheet, same definitions and controls.
- B. Strong deterministic baseline: normalized header aliases, explicit semantic dictionary, lexical/fuzzy token candidates with type/period/unit checks, explicit null on ambiguity.
- C. Hybrid: run B first; model proposes matches or abstains on unresolved fields using only synthetic headers and supplied metadata. Rank limited candidate fields, cite supplied definition and raw header, require human approval. All arms run identical deterministic validation and generate the same review report. Log raw first-pass mappings before corrections.
- Optional D. LLM-only first pass as an ablation to quantify whether the hybrid adds value; never relax safety checks.

### Minimum evaluation set

Create at least 12 held-out synthetic schema variants (separate from development/tuning fixtures; larger sample encouraged). Include easy known aliases as well as difficult semantic cases; vary independently generated ground-truth values and compare clean and intentionally corrupted files. Reserve schema *families*, not random rows from the same schema, to avoid leakage.

Cover tests: (1) familiar aliases, (2) unfamiliar synonyms, (3) abbreviated/cryptic names with definitions, (4) same headers with different meanings, (5) truly ambiguous tax item with no definition, (6) employee vs employer tax collision, (7) missing former employee, (8) duplicate/ambiguous identity, (9) wrong report period/entity, (10) decimals/negative values and missing vs zero, (11) offsetting employee-level errors with preserved totals, (12) unsupported transaction granularity or mixed entities. Include clean negative controls so a system that blocks everything cannot win. Include at least one missing independent-control case and one header-only context ablation. Cases may combine faults but record all expected flags.

Ground truth: authored independently of AI suggestions, with source definitions, expected correct mappings or required abstentions, exact per-ID and aggregate control totals from an independently authored synthetic statement, expected blocks and explanations. Review with a second reviewer if available; resolve label disagreements before running. No confidential provider schemas, customer records, account credentials or live payroll. Lock evaluation labels before seeing model output.

### Metrics and pass/fail criteria (proposed thresholds; not measured results)

| Dimension | Record | Proposed gate |
| --- | --- | --- |
| First-pass mapping | Precision = correct proposed / proposed; recall = correct proposed / resolvable required fields; F1; separate correct abstention rate for unresolved fields | Report each arm, per fixture family and overall; no averaging away high-severity errors. |
| Final mapping / critical blockers | Correctness of reviewed required fields; false pass = ready when any critical seeded blocker remains | Zero false passes on the finite held-out suite; all supported critical seeded errors flagged or correctly blocked. This is test coverage, not a statistical safety guarantee. |
| False alarm / usefulness | Clean fixtures passing, unnecessary review flags, coverage on resolvable inputs, unresolved questions | All clean in-scope fixtures with confirmed definitions and valid controls should pass after review; don't optimize by refusing everything. |
| Human work | Active person-minutes including setup, review, corrections and re-test; number of edits and clarifications; separate elapsed time/model latency | Proposed commercial exploration threshold: at least 25% lower median paired active time than strong rules arm, with identical or better final correctness and no critical false passes. Threshold is a project choice, not industry benchmark. |
| Repeatability / cost | Model/version, prompt, response, input hash, 3 repeated runs per variant where practical, token cost and variance | Report variability and failures; treat non-JSON, invented fields or unavailable model as block/fallback. |

For timing: use equivalent variants, randomize/counterbalance arm order, keep reviewer from seeing ground truth, control learning effects, log every active interval, and report paired per-case times, medians and ranges. If only one reviewer is available, call the timing exploratory, not generalizable; no fabricated human time from machine inference. Ask consent before any practitioner interview; do not solicit employer-confidential metrics or documents. Conduct separate qualitative interviews about general, publicly discussable workflows, difficulty and existing tools; no employer outreach on Mery's behalf without approval.

### Decision rules

- If hybrid reduces verified human effort without more critical failures, keep it and test additional formats. 
- If the rule baseline is as fast and accurate, retain rules; use AI only where incremental benefit is demonstrated.
- If independent controls are not obtainable or key semantics cannot be confirmed, block the case; no automatic import, tax calculation, live payroll, or production claims.
- If competing products already meet the target persona's needs, narrow further to a test/support utility, or stop rather than invent a commercial gap.

## 5. Research limitations and next actions

- Desktop review of public vendor documentation, review-platform analyses, regulator definitions and primary schema-matching research. Searches targeted payroll preparation hours, migration exceptions, existing migration automation and LLM schema matching; this is not a systematic literature review.
- No actual provider access, measurements of specialist work, product trials, interviews, market demand estimates, or payroll-specific LLM results. Provider reports and feature claims are not independent performance measurements. Academic metrics come from other domains and older model versions.
- Priority matrix is a test-design judgment using documented failure modes and potential consequences; no observed frequency/difficulty ranking. Exact relative human effort remains unknown.
- Next: approve the revised research hypothesis, define synthetic schema/control contracts with an independent keyed reconciliation layer, build strong deterministic baseline, and preregister evaluation. Actual measurements belong in Phase 4; no invented ROI or time savings.

**Status:** Phase 1 deep-dive evidence documented; scope approval remains open. Public information and synthetic examples only.
