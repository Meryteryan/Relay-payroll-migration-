# Practitioner discovery — LinkedIn outreach sprint

**Owner:** Mery. **Status:** planned; no outreach sent or interviews conducted. Runs in parallel with [Phase 2](https://github.com/Meryteryan/Relay-payroll-migration-/issues/2). [Track outreach progress](https://github.com/Meryteryan/Relay-payroll-migration-/issues/5).

## Goal

Understand how payroll migrations really work, which steps consume active human effort, where exceptions arise, what existing tools already solve, and whether a lightweight review-first utility would be useful. Seek disconfirming evidence; this is discovery, not sales or recruiting on behalf of any employer.

## Who to contact

| Priority | Persona | Research angle |
| --- | --- | --- |
| 1 | Independent payroll consultant / implementation partner | Multiple systems, repeatable bottlenecks, existing tools |
| 2 | Former payroll implementation specialist | General, non-confidential workflows and recurring exceptions |
| 3 | Payroll implementation manager | General resourcing and review gates; no internal metrics |
| 4 | Payroll accountant / payroll administrator | Customer-side preparation, history, reconciliation |
| 5 | HR/finance operator with recent migration experience | Customer effort, handoff and trust |

LinkedIn search phrases: "payroll implementation specialist", "payroll conversion consultant", "payroll implementation consultant", "payroll migration", "payroll onboarding specialist", "HRIS implementation", "payroll manager". Prioritize people who publicly indicate payroll conversion or implementation work. Avoid soliciting current or former colleagues for nonpublic employer details.

## Outreach sequence (copy and personalize)

**Connection request (short):**

Hi [First name], I'm exploring ways to reduce manual work during payroll migrations through an independent research project. Your payroll implementation experience caught my eye. I'd love to connect and learn from your perspective.

**Direct message (15-minute ask):**

Hi [First name],

I'm working on an independent research project exploring whether AI can reduce the manual work involved in payroll migrations without compromising accuracy.

Given your experience in payroll implementation, I'd love to learn more about where migrations tend to get complicated and which processes still require human intervention.

Would you be open to a 15-minute conversation? I'd really appreciate your perspective.

**One follow-up (5–7 business days later):**

Hi [First name], just following up on my payroll migration research. I'd still love to hear your general perspective, even if it's just a quick written answer about the most time-consuming part of a migration. No worries at all if now isn't a good time.

Personalize the opener with a genuine public profile detail. Send manually, don't automate or spam. Stop after one follow-up or a decline. Do not imply representation of Warp, Rippling, or another company.

## 15-minute discovery call

- 0–2 min: introduce the independent project; ask permission to take anonymized notes, explain no confidential data is wanted. Let them decline any question. No recording without explicit consent.
- 2–8 min: workflow and problem discovery.
- 8–12 min: exception severity, existing solutions and human oversight.
- 12–15 min: disconfirm hypothesis, thank them, ask whether a fictional prototype review later would interest them.

Questions (adapt to the conversation, do not lead):

1. Can you walk me through a typical payroll provider migration at a general level? What inputs, actors and reviews are involved?
2. Which steps tend to require the most manual work? Is the work mostly interpreting data, entering values, coordination, or resolving exceptions?
3. What types of discrepancies tend to be hardest to resolve? What makes them difficult?
4. Which parts are already automated? Which tools or approaches can be discussed publicly?
5. Where do existing automations fall short, if at all? Do known report formats make the task straightforward?
6. If you could eliminate one repetitive migration task, what would it be?
7. What would prevent you from trusting an AI-generated field mapping or reconciliation report?
8. What would a specialist need to independently verify before approving a draft? Are suitable independent controls normally available?
9. What types of employers or migrations would not benefit from this tool?
10. (Optional) If we build a completely fictional example, would you be interested in reviewing whether the workflow feels realistic?

Do not ask for specific internal hours, confidential implementation practices, customer identities, real exports, screenshots, credentials, unreleased plans, pricing, or documents. If someone volunteers sensitive information, redirect to general concepts and do not record it. No recording without informed consent; no identifiable quotes without explicit consent.

## Sprint plan

| Target | Goal |
| --- | ---: |
| Qualified profiles | 30 |
| Personalized messages | 20 |
| Follow-up | Once per nonresponse |
| Voluntary conversations | 5 |
| Synthesis | After the first 5 conversations or one week of outreach, whichever is practical |

Targets are not response-rate estimates. Holidays and availability may affect timing. No requirement to finish interviews before technical design; keep this track open and adjust based on insights.

### Tracking template

Use an anonymous participant code only. Keep names, contact information, profile URLs and scheduling correspondence outside GitHub. The table is a blank template; no people have been contacted.

| Code | Persona | Outreach status | Reply / call status | General non-sensitive theme | Next action |
| --- | --- | --- | --- | --- | --- |
| P01 |  | Not started |  |  |  |

Aggregate weekly: profiles reviewed, messages sent, replies, calls completed, and nonresponse/declines. Record only participant-approved anonymous notes.

### Interview notes template

- Participant code, general role, date (optional), consent to anonymous notes:
- General workflow stages:
- Largest active-work burden (qualitative):
- Difficult exception and why:
- Existing automation and limits:
- Appropriate review/independent evidence:
- What contradicts Relay's hypothesis:
- Implications / next test:
- Uncertainty and potential selection bias:

### Synthesis and decision

Group by persona and workflow stage; distinguish firsthand general observations from hypotheses. Count how many interviewees independently mention themes, with denominators; five conversations cannot establish industry prevalence. Do not convert rough recollections to measured specialist labor savings. Compare themes with documented source evidence, noting contradictions. If mapping is already straightforward or independent controls cannot be obtained, revise the prototype or stop. If exception investigation remains burdensome, refine fixture families and evaluation. Market demand and measured performance remain unverified until tested.

**Privacy:** Only public documentation, fictional payroll examples and consented anonymized, non-sensitive practitioner observations. Keep repository private; do not collect personal or employer-confidential data.
