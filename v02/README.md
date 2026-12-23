# Relay v0.2 — payroll migration preflight MVP

**Independent synthetic-data lab.** This is a review tool, not an actual payroll migration, tax/compliance calculator, destination import or production service.

## Run it

**[Hosted synthetic demo](https://radiant-kangaroo-9884e8.netlify.app/)** (manually deployed; source repository private).

1. From the private repository, download [relay-v02.html](../relay-v02.html) using GitHub's raw/download control, then open the downloaded file in a modern desktop browser. The file bundles its own fictional cases, CSS and scripts; no network requests or dependencies. If a browser blocks local Web Crypto, use the local server option below.
2. Or download/clone the repository, open `v02/index.html`, or run `python -m http.server 8000 --bind 127.0.0.1` from the repository root and open `http://localhost:8000/v02/`.
3. Choose the **Clean migration** guided card (or Clean · known headers under Other test cases), inspect eight suggested mappings and their definitions, check the four reviewer attestations (only after actually reviewing the fictional evidence), then **Confirm mapping & run checks**.
4. Try **Hidden discrepancies** (Offset errors · totals still match). Aggregate totals match, but employee gross and net values differ; normalized export is blocked. Download the diagnostic JSON to inspect the differences.
5. Try **AI mapping challenge** (Unfamiliar headers · AI challenge). Clear mappings if needed, generate a metadata-only prompt. Review its contents, copy it to your chosen model, paste the structured response and record the model/version. Validate and apply proposals. Review and confirm each. There is also a clearly labeled hand-authored mock response for this development fixture; this tests the protocol, not AI quality.
6. Check **Start in manual-only mapping mode** before loading to start with no rule proposals; changing modes invalidates the current run. No model is required for manual/rule mapping. If the model gives invalid JSON, proposes unknown/colliding fields, lacks definitions, or abstains, resolve by documented manual review or keep the case blocked. Never manufacture data or evidence.

The existing root `index.html` and original regression tests remain unchanged.

## Implementation

- `core.js`: strict CSV and duplicate-key-aware JSON parsing; scope and shape checks; exact integer-cent normalization; conservative alias/fuzzy candidates, semantic vetoes, abstention and model-proposal validation; reviewer attestation bound to SHA-256 input/mapping revisions; unique employee ID reconciliation, per-person category/amount comparisons and separately supplied aggregate controls. Block normalized output on any critical finding.
- `ui.js`, `index.html`, `style.css`: offline review workflow, optional metadata-only copy/paste model adapter, diagnostics and gated normalized JSON downloads. No credentials, external scripts, APIs, or automatic model request.
- `../fixtures/v02/development.json`: 12 generated fictional **development** cases; base expected control data was specified independently in Phase 2. They are not the held-out benchmark.
- `../relay-v02.html`: standalone build with hash-pinned embedded scripts/CSS and network-disabled CSP.
- `../tests/v02.test.cjs`, `../tests/standalone.test.cjs`: deterministic engine and generated-artifact tests.
- `../tests/browser-smoke.py`: optional end-to-end smoke test for UI and downloads (requires installed Chromium and Python Playwright).

### Reproduce

Requires Node 20+ for the tests; no npm dependencies.

```sh
node fixtures/v02/generate.cjs
node v02/build-standalone.cjs
node --test tests/*.test.cjs
# Optional, if Python Playwright and a Chromium executable are installed:
python tests/browser-smoke.py
```

The tests exercise the actual core; the standalone test verifies embedded code and CSP hashes plus DOM IDs. Files are synthetic and stored locally; no remote model is called. Manual standalone browser checks were completed for the earlier Phase 3 build. The presentation release adds guided cases, evidence preview and manual-only mode; 40 Node tests pass, but the real-browser visual and automated click/download QA of this updated build remain **unverified** ([#6](https://github.com/Meryteryan/Relay-payroll-migration-/issues/6)). Do not treat passing Node tests as browser validation.

## Safety and limits

- Narrow v0.2 contract: one fictional U.S. entity, USD, simple cash-only calendar-YTD employee summaries; no actual payroll, credentials, proprietary schema, real records, transaction reconstruction or tax/benefits handling.
- Control documents are user supplied; independent provenance and correct source semantics cannot be established by hashes or keyword checks. A human must verify them. The semantic veto list is conservative and incomplete; the fictional-record guard is not a reliable PII detector. Never submit real data.
- Model output is untrusted and validated as proposals. One genuine model response was evaluated on a known fictional development case in Phase 3, not a holdout benchmark. The illustrative mock is not AI performance evidence. Model/version is user-reported; prompt and response hashes bind the most recently applied response, not an independently verified model identity. For full research reproducibility, retain validated synthetic prompts/responses separately in Phase 4 with permission and no sensitive information.
- Review state is bound in-memory to the exact source and approval revision, not a signature or access-control system. Refreshing restarts the run. The browser engine performs explicit shape/cross-field checks; the machine-readable Phase 2 schema remains the separate structural reference.
- A ready-for-review result means the fictional data was consistent with the supplied independent controls and reviewer attestations in this narrow program. No automatic import/go-live or assurance about legal correctness, provider compatibility, or labor savings.
