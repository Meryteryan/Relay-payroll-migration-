# Relay — AI-assisted payroll migration lab

An independent, synthetic-data experiment exploring whether an AI-assisted field-mapping and deterministic reconciliation pipeline could reduce payroll migration work while preserving human oversight and data quality.

## Quick start

- Open `index.html` in a desktop browser (download the file first if viewing it in GitHub).
- Load the exception sample, inspect its mappings, confirm them, and run validation.
- Try the clean sample. It passes the eight-field demonstration checks and all five independent control totals.
- Try the AI mapping challenge. Copy its generated prompt into a language model, paste the proposed mapping JSON, review the fields and run validation.

No installation, API keys, payroll provider access or live employee data are needed. The offline prototype uses rules and deterministic code; the AI integration is an optional manual model-in-the-loop workflow.

## Project management

- [Roadmap and project sections](ROADMAP.md)
- [Phase tracker — GitHub Issues](https://github.com/Meryteryan/Relay-payroll-migration-/issues)
- [Decision log](docs/decisions.md)

**Current phase:** [Phase 2: Technical feasibility](https://github.com/Meryteryan/Relay-payroll-migration-/issues/2) — [architecture design](docs/architecture/README.md). [Phase 1 research](https://github.com/Meryteryan/Relay-payroll-migration-/issues/1) is complete for the current scope; [practitioner discovery](docs/research/practitioner-discovery.md) runs in parallel. The working prototype remains the original baseline, not v0.2.

## Research

See [research agent instructions and experiment plan](docs/research-agent.md) for the problem statement, architecture, public sources, guardrails and evaluation metrics.

## Tests

Run `node --test tests/validation.test.cjs` from the repository root (Node.js 20+). Tests exercise the actual embedded validation logic, including the clean and deliberately broken synthetic fixtures, mapping conflicts, missing controls, currency parsing, CSV quoting and model-output validation.

## Scope and limitations

This is not a payroll product, actual provider integration, or tax-compliance certification. It does not run payroll or import anything into a live system. File-level validation covers a simplified one-employee-per-row year-to-date summary with a deliberately narrow gross-to-net equation. A passing demo is not production approval.

Use fictional payroll data, publicly available information and consented anonymized non-sensitive practitioner observations only. Do not commit sensitive employee records, employer-confidential information, credentials, unreleased strategies, or proprietary provider schemas. Human payroll specialist review is essential before any real migration.
