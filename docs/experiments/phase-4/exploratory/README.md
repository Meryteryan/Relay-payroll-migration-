# Exploratory first-pass mapping — December 22, 2026

**Not the frozen human-labeled benchmark.** The 24 candidate cases were engineered to stress unfamiliar headers and semantics, pre-screened against Relay's contract, and checked against author-specified labels only. The 12 development fixtures remain excluded. No model comparison or timed human workflow has been completed. Do not tune the core on these outcomes before claiming an unseen benchmark.

## Rules-only first pass

Ran the existing frozen deterministic rules without the reference labels; then scored the independent output file against the author-side candidate labels. Two cases refused on input scope as intended, leaving 22 mapping-applicable cases (176 targets).

| Metric | Observed author-labeled result |
| --- | ---: |
| Correct non-null proposals | 16 |
| Incorrect non-null proposals | 0 |
| Resolvable targets | 172 |
| Correctly proposed / resolvable (recall) | 16/172 (9.3%) |
| First-pass proposal precision | 16/16 (100%) |
| Unnecessary abstentions (resolvable but unmapped) | 156 |
| Correct abstentions (unresolvable) | 4/4 |
| Scope refusals matching authored expected code | 2/2 |

The conservative rule engine left most of these intentionally unfamiliar schemas unresolved. Precision on 16 proposals is a small denominator, not proof of reliable mapping. The 9.3% recall reflects the challenge-focused candidate construction, not a representative payroll population or what existing migration tools achieve. No manual correction, approval, exception-recall benchmark, final readiness comparison, time measurement or labor savings were estimated. Scope refusals are not mapping trials.

- [Raw rule proposals](rules-first-pass.json)
- [Scored author-side comparison](rules-score.json)

## Preselected hybrid pilot (pending)

Three cases chosen to cover a well-defined unfamiliar schema, a missing definition and incompatible combined tax semantics. The selection targets scenario coverage; the pilot script was created after the baseline run, so it is not a preregistered independent comparison. Candidate labels remain author-specified and visible to the author. Use fresh independent model chats with no project history, send only the supplied prompt, and keep raw responses, including malformed or rejected outputs.

[Open/download private pilot collector](../../../../benchmark-model-pilot.html) or use [exact metadata prompts](pilot-prompts.json). Select each case, copy its prompt into a new chat, record the displayed model/version if known, paste its raw response, then download responses JSON. Do not copy the answer key or records. The collector has no network calls and has not undergone actual browser QA. The hybrid assessor should validate against the exact rule mapping and prompt; on invalid proposals preserve raw output and use frozen rules as fallback. Compare first-pass metrics on the same three cases, not the entire 24-case rules set. Repeat later with independent labels and reviewers. Do not present this exploratory subset as production accuracy or savings.

Reproduce:
```sh
node fixtures/benchmark-v1/run-rules.cjs
node fixtures/benchmark-v1/score-rules.cjs
node fixtures/benchmark-v1/build-pilot.cjs
```
