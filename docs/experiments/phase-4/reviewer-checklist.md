# Candidate label review — before benchmark

For an independent label reviewer, not a timed participant: inspect [case inputs](../../../fixtures/benchmark-v1/cases.json) and [author-specified labels](../../../fixtures/benchmark-v1/reference/author-labels.json). No model output is ground truth. Everything is fictional.

For each case:
1. Verify the source headers and definitions against the eight canonical target definitions. Record the exact header or explicit null if it cannot be confidently resolved. Reject taxable-wage substitutions, employee/employer combinations or unknown amounts.
2. Check the declared scope and independent fictional employee roster/control balances. For each unused column determine if the declared meaning is genuinely separate from the v0.2 contract.
3. Check the seeded anomaly, affected field and employee (if any), expected terminal status, and whether mapping is applicable. Distinguish necessary refusal before mapping from a row-level error. For clean cases verify balance and completeness from the supplied controls.
4. Record accept/revise/reject with rationale and anonymous reviewer role. If labels change, version the revised set and freeze the exact files before evaluation. If no independent reviewer is available, explicitly downgrade to a design-side exploratory exercise; do not claim human-labeled ground truth.

Use the [review log template](label-review.csv). Once labels are accepted, assign cases without revealing answer keys. Do not send control amounts, records, expected labels or the benchmark authoring files to a model. Never substitute real payroll.
