# Phase 3 — observed model-assisted development trial

**Date:** December 22, 2026 (Pacific time). **Build:** Relay v0.2, implementation commit `75ebaff0ff22155e87113da226cba58eadf8eb1e`. **Fixture:** `unfamiliar` (Unfamiliar headers · AI challenge), two fictional employees, simple cash YTD.

## Procedure and observations

1. The operator opened the standalone HTML in a desktop browser, selected the unfamiliar-headers case, cleared mappings and generated a prompt. The prompt contained eight fictional targets and eight fictional source headers/definitions, not employee records, amounts or control values.
2. The prompt was pasted into this project's ChatGPT conversation for an actual model response (not Relay's mock button). The displayed model label was `ChatGPT`; exact model identifier/version was not recorded.
3. The initial copy/paste contained markup escape entities and stray backslashes. Relay displayed “Malformed model JSON or duplicate keys” and refused the malformed proposal. Copying the corrected JSON from a code block resolved the issue. This was a formatting/copy failure, not evidence of a mapping error.
4. The validated model proposals were applied; Relay indicated explicit human review was still required. All four attestations were recorded as true in the subsequently downloaded review packet.
5. The browser assessment showed Ready for review, all five independent aggregate controls matched and zero blocking findings. The operator successfully downloaded the normalized review packet and supplied it for inspection.

## Result

| Measure | Observed |
| --- | ---: |
| Proposed and accepted model mappings | 8/8 |
| Employee-keyed comparisons | 14/14 matched |
| Independent aggregate controls | 5/5 matched |
| Fictional employee rows in output | 2 |
| Blocking findings | 0 |
| Recorded approval attestations | 4/4 true |
| Final status | READY_FOR_REVIEW |

| Control | Expected | Observed | Difference |
| --- | ---: | ---: | ---: |
| Employee count | 2 | 2 | 0 |
| YTD gross | $9,000.00 | $9,000.00 | $0.00 |
| YTD employee tax | $1,800.00 | $1,800.00 | $0.00 |
| YTD deductions | $300.00 | $300.00 | $0.00 |
| YTD net | $6,900.00 | $6,900.00 | $0.00 |

## Evidence and reproducibility

- [Original user-downloaded fictional review packet](evidence/2026-12-22-unfamiliar-review.json). No real employee data. All monetary values in this JSON are integer cents.
- Packet SHA-256: `4288198c1772f5ef1e11e09831a45882a94723964593616b9c6ff795ec5baf56`.
- Recomputed the prompt from the development fixture, reconstructed the exact proposal text using the packet's mapping rationales and null questions, and verified both SHA-256 hashes against the exported model record. Recomputed all four input hashes and the approval binding (using the UI's two-space envelope serialization), applied the proposals through the deterministic core, and reproduced the entire downloaded JSON byte-for-byte.
- To reproduce from repository root (Node.js 20+):

```js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const R = require('./v02/core.js');
const fixture = require('./fixtures/v02/development.json')
  .find(x => x.id === 'unfamiliar');
const raw = fs.readFileSync('docs/experiments/evidence/2026-12-22-unfamiliar-review.json', 'utf8');
const packet = JSON.parse(raw);
(async () => {
  const input = await R.loadInput(fixture.csv,
    JSON.stringify(fixture.envelope, null, 2),
    fixture.envelope.source.file_name, { synthetic: true });
  const empty = R.emptyMapping();
  const proposal = JSON.stringify({
    version: packet.model_record.version,
    proposals: packet.mapping.map(({target, header, rationale}) =>
      ({target, header, rationale, question: null}))
  }, null, 2);
  assert.equal(await R.sha(R.promptFor(input, empty)),
    packet.model_record.prompt_sha256);
  assert.equal(await R.sha(proposal), packet.model_record.proposal_sha256);
  assert.deepEqual(input.hashes, packet.hashes);
  const mapping = R.acceptModel(input, empty, proposal);
  const approval = await R.approve(input, mapping, packet.dispositions,
    packet.approval.attest, packet.revision, packet.model_record);
  assert.deepEqual(approval, packet.approval);
  const result = await R.evaluate(input, mapping, packet.dispositions,
    approval, packet.revision, packet.model_record);
  assert.equal(JSON.stringify(result, null, 2), raw);
  console.log('Byte-for-byte packet replay passed');
})().catch(e => { console.error(e); process.exitCode = 1; });
```

## Interpretation and limits

This verifies that the manual AI handoff, JSON rejection/recovery, human confirmation, deterministic reconciliation and normalized download worked in one real browser trial. The exact model version remains unknown. The fixture is a known, intentionally straightforward development case with explicit definitions; this is not a blind holdout or general accuracy estimate. No model-to-model comparison, labor timing, ROI, tax compliance or production-readiness conclusions. The replay uses the recorded response, not a second live model call. Screenshots were reviewed but not committed.

## Next browser tests

- [x] Offset errors · totals still match: observed five matched aggregates, four employee-level findings, status BLOCKED and disabled normalized download; [diagnostic packet](evidence/2026-12-22-offset-diagnostic.json) saved and replayed exactly. This test used deterministic alias rules, not AI.
- [x] Revoked-approval state after a successful assessment observed: unchecked attestations, Not confirmed and absent assessment. Stale green confirmation message found and fixed; [post-fix visual check pending](https://github.com/Meryteryan/Relay-payroll-migration-/issues/6).
- [x] Baseline clean known-headers case passed; [downloaded review packet](evidence/2026-12-22-clean-review.json) replayed exactly.
- [ ] Run automated modular and standalone Playwright smoke and retest patched UI in a real browser ([#6](https://github.com/Meryteryan/Relay-payroll-migration-/issues/6)).
