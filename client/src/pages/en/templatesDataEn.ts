export interface TemplateDocumentEn { id: string; title: string; kind: "template" | "example"; summary: string; body: string }

// English copy of shared/templates.ts. Same ids, same structure; the French version is the reference.
export const templateDocumentsEn: TemplateDocumentEn[] = [
  {
    id: "lettre-annonce-visite",
    title: "Monitoring visit announcement letter",
    kind: "template",
    summary: "Announce a visit to a site: dates, agenda, documents and people to make available.",
    body: `MONITORING VISIT ANNOUNCEMENT LETTER
(Template to adapt: replace each element in square brackets)

[City], [date]

For the attention of [First name SURNAME], [position]
[Department] — [Site]

Subject: announcement of a monitoring visit — study [study code] "[short title]"

Dear Madam or Sir,

As part of the follow-up of study [study code] conducted at your site, I propose a monitoring visit on [date], from [time] to [time].

Proposed agenda:
1. Opening and update on recruitment
2. Verification of informed consents
3. Review of source data and comparison with the eCRF (sample of [number] records)
4. Follow-up of adverse events and their reporting
5. Study product: stock, temperatures, accountability
6. Investigator site file and essential documents
7. Open queries and deviations
8. Presentation of findings and discussion with the team

Please make the following available: the investigator or their representative, [the pharmacist], [the research coordinator], as well as the source records of the participants included, the investigator site file, the temperature logs and the product accountability records.

Please confirm the date and availability before [deadline].

[First name SURNAME]
Clinical Research Associate — [sponsor organisation]
[telephone] — [professional e-mail address]

Reminder: no data that directly identifies a participant may appear in this correspondence.`,
  },
  {
    id: "lettre-suivi-visite",
    title: "Monitoring visit follow-up letter",
    kind: "template",
    summary: "Report the findings: facts, risks, expected actions, owners and deadlines.",
    body: `MONITORING VISIT FOLLOW-UP LETTER
(Template to adapt: replace each element in square brackets)

[City], [date]

For the attention of [First name SURNAME], principal investigator
[Department] — [Site]

Subject: report of the monitoring visit of [date] — study [study code]

Dear Madam or Sir,

Thank you for the welcome during the visit of [date], conducted with [people present and positions].

1. Reminder of the scope
Participants reviewed: [number] out of [number] included. Points covered: consents, source data, safety, product, investigator site file, queries and deviations.

2. Findings
For each finding: the observed fact, the risk incurred, the expected action, the owner and the deadline.

Finding no. 1
- Fact: [factual description, without identifying data]
- Risk: [risk to participants, data or compliance]
- Expected action: [precise action]
- Owner: [position] — Deadline: [date]

Finding no. 2
- Fact: [factual description]
- Risk: [risk]
- Expected action: [precise action]
- Owner: [position] — Deadline: [date]

3. Positive points
[Compliant or noteworthy elements observed during the visit.]

4. Expected response
Please send your answers and the evidence of the actions taken before [date]. Unresolved points will be followed up with [position of the sponsor contact].

5. Next step
Next visit envisaged: [period].

[First name SURNAME]
Clinical Research Associate — [sponsor organisation]
[telephone] — [professional e-mail address]

Reminder: no data that directly identifies a participant may appear in this correspondence.`,
  },
  {
    id: "log-delegation",
    title: "Delegation of tasks log",
    kind: "template",
    summary: "Trace each delegated task: person, qualification, period and signatures.",
    body: `DELEGATION OF TASKS LOG
(Template to adapt: national law or the sponsor may require its own format)

Study: [code and short title]
Site: [name and site number]
Principal investigator: [First name SURNAME]

Delegation table (one row per person and per task):

| Name and position | Delegated task | Qualification verified (training, date) | Start of delegation | End of delegation | Investigator's signature | Delegate's signature |
|---|---|---|---|---|---|---|
| [Name, position] | [e.g. taking vital signs] | [GCP training, date; protocol training, date] | [date] | [date or "ongoing"] | | |
| [Name, position] | [e.g. eCRF data entry] | [trainings and dates] | [date] | [date] | | |
| [Name, position] | [e.g. product management] | [trainings and dates] | [date] | [date] | | |

Rules of use:
- Every task is delegated before it is first performed, never retroactively.
- Tasks requiring a medical qualification are reserved for qualified persons.
- Every arrival, departure or change of task gives rise to a new dated and signed row.
- Access to systems (eCRF, randomisation) corresponds to the tasks delegated.`,
  },
  {
    id: "fiche-poste-arc",
    title: "CRA job description",
    kind: "template",
    summary: "Define the position: duties, prerequisites, reporting line and evaluation.",
    body: `JOB DESCRIPTION — CLINICAL RESEARCH ASSOCIATE (CRA)
(Template to adapt: contract, status and pay fall under the labour law of the country and must be validated by the organisation)

1. Title and reporting line
Position: Clinical Research Associate
Hierarchical reporting line: [position, e.g. project manager / sponsor]
Studies concerned: [codes and short titles] — Sites: [list and location]

2. Duties
Ensure the monitoring of sites before, during and after the conduct of studies, in compliance with the protocol, good clinical practice and the sponsor's procedures.

3. Main activities
Before a site opens: prepare and conduct the initiation visit, verify the regulatory documents, train the team, recommend activation.
During the study: announce and conduct monitoring visits, verify consents, source data, safety, product and investigator site file, present the findings to the team, write the follow-up letters and verify that actions are closed.
Afterwards: conduct the close-out visit, close the queries, reconcile the product, organise archiving.
Cross-cutting: escalate risks to the project manager, keep the tracking tools up to date, take part in team meetings.

4. Prerequisites
Up-to-date training in good clinical practice (certificate to be provided).
Degree: [e.g. bachelor's/master's in life sciences, health or equivalent].
Experience: [e.g. a first supervised experience accepted, or X years].
Languages: professional French required [specify whether the records are in French]; [other language depending on context].
Qualities: documentation rigour, good relations with teams, ability to write factual findings.

5. Travel
[Expected frequency and scope, e.g. monthly visits in [area].]

6. Evaluation
Supervised onboarding period (visits in pairs with an experienced CRA, review of the first reports).
Indicators: quality and timeliness of reports, rate of closed actions, compliance of visits with the monitoring plan.`,
  },
  {
    id: "plan-capa",
    title: "Corrective and preventive action plan (CAPA)",
    kind: "template",
    summary: "Handle a finding: cause, actions, owners, deadlines and effectiveness check.",
    body: `CORRECTIVE AND PREVENTIVE ACTION PLAN (CAPA)
(Template to adapt: to be validated by the organisation's quality function)

Finding reference: [source: audit/inspection/deviation — identifier — date]
Study / site concerned: [study code, site]

1. Factual description of the finding
[What was observed, without interpretation or identifying data.]

2. Cause analysis
Immediate cause: [what directly produced the finding]
Underlying cause: [failing process or organisation]
Root cause: [why the process allowed the failure — 5 whys method or equivalent]

3. Corrective actions (handle the existing finding)
| Action | Owner | Deadline | Evidence expected | Status |
|---|---|---|---|---|
| [action] | [position] | [date] | [document, record] | [in progress/closed] |

4. Preventive actions (prevent recurrence)
| Action | Owner | Deadline | Evidence expected | Status |
|---|---|---|---|---|
| [action: procedure, training, check] | [position] | [date] | [document, record] | [in progress/closed] |

5. Effectiveness check
How and when the effectiveness of the actions will be verified: [method, indicator, review date].

6. Validation
Written by: [name, position, date] — Verified by: [quality, date] — Approved by: [position, date]`,
  },
  {
    id: "exemple-lettre-suivi-remplie",
    title: "Completed example: visit follow-up letter",
    kind: "example",
    summary: "The follow-up letter template completed with entirely fictitious data.",
    body: `ENTIRELY FICTITIOUS EXAMPLE — any resemblance to a real study or site is coincidental.

MONITORING VISIT FOLLOW-UP LETTER

Cotonou, 18 November 2026

For the attention of Dr A. GBEGNON, principal investigator
Internal medicine department — Parakou Referral Hospital (site 03)

Subject: report of the monitoring visit of 16 November 2026 — study PALM-2026-014

Dear Dr GBEGNON,

Thank you for the welcome during the visit of 16 November, conducted with yourself, Ms R. ADJOVI (coordinator) and Mr K. TOSSOU (pharmacist).

1. Reminder of the scope
Participants reviewed: 6 out of 9 included. Points covered: consents, source data, safety, product, investigator site file, queries and deviations.

2. Findings

Finding no. 1
- Fact: two eCRF queries open for more than 30 days (visits V3 and V4).
- Risk: delay in data cleaning before the interim review.
- Expected action: resolve or comment on each query.
- Owner: coordinator — Deadline: 2 December 2026.

Finding no. 2
- Fact: a temperature reading of 9 November is missing from the product log.
- Risk: incomplete storage traceability.
- Expected action: check the logger, document the deviation according to the procedure and remind the team of the procedure to follow.
- Owner: pharmacist — Deadline: 25 November 2026.

Finding no. 3
- Fact: the protocol training of a recently delegated nurse is not dated in the log.
- Risk: delegation not documented before activity.
- Expected action: regularise the log line with the actual training date (without backdating) and train before any new task.
- Owner: investigator — Deadline: 25 November 2026.

3. Positive points
Consents complete and dated before any procedure for the 6 records reviewed; safety logs up to date.

4. Expected response
Please send your answers and the evidence of the actions taken before 2 December 2026. Unresolved points will be followed up with the project manager.

5. Next step
Next visit envisaged: week of 11 January 2027.

S. AGOSSA
Clinical Research Associate — Institute for Health Research (fictitious organisation)
[telephone] — [professional e-mail address]`,
  },
];
