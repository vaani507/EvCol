# Weekly Progress Journal — Jaskaran Singh (Roll No: 1024160033)

**Project Name:** Event Collision Detector: Predictive Launch-Window Intelligence

The dates follow the 2026 [team Gantt chart](../../docs/GanttChartEvCol/EvCol_Gantt_Chart.pdf). Weeks 7–18 are a retrospective based on assigned work, project files and dated repository updates. The chart gives target dates for completed tasks.

## Week 1 (3–9 August) — Collision Scoring & Project Research

* Participated in group brainstorming sessions for project selection.
* Researched heuristic collision scoring methods and evaluated blind-spot scheduling issues to identify the key factors affecting launch-window conflicts.
* Studied temporal proximity, industry relevance, audience overlap, event magnitude, and media friction as potential scoring factors.

## Week 2 (10–16 August) — Backend Architecture Feasibility

* Researched methods to analyze event data and compute collision risk using Python, Pandas, and Scikit-learn utilities.
* Investigated FastAPI for developing launch-date submission and risk-scoring endpoints.
* Evaluated PostgreSQL and Elasticsearch as storage solutions for user/session data and external event data.

## Week 3 (17–23 August) — Proposal Text Drafting

* Drafted sections on the Problem Statement, Project Scope, and Evaluation Metrics, including Collision Score Latency (CSL), in the LaTeX project proposal.
* Formulated the theoretical logic for the collision analysis engine by considering temporal proximity, industry relevance, audience overlap, event magnitude, and media friction.
* Contributed to defining the proposed workflow for event retrieval, risk calculation, and alternative-date recommendations.

## Week 4 (24–30 August) — Document Review & Proofreading

* Collaborated on proofreading the project proposal and supporting LaTeX files.
* Assisted in checking the system logic and reviewing the DFD and Use Case diagrams.
* Reviewed the event ingestion and backend workflow for consistency with the proposed architecture.
* Cleaned up document formatting and adjusted author metadata according to instructor instructions.

## Week 5 (31 August–6 September) — Event Ingestion & Collision Analysis

* Worked on the initial event ingestion workflow for retrieving external event information.
* Studied the required event attributes for calculating collision risk around a proposed launch date.
* Worked on implementing the initial **±7-day event retrieval window** for identifying nearby competing events.
* Began developing the explainable heuristic scoring logic for classifying collision risk as High, Medium, or Low.

## Week 6 (7–13 September) — Risk Scoring & Recommendation Logic

* Continued development of the collision-risk scoring component.
* Worked on identifying the primary events contributing to the calculated risk score.
* Contributed to the logic for identifying lower-risk alternative launch dates around the proposed date.
* Worked on connecting event retrieval, scoring, and recommendation components with the backend workflow.
* Reviewed the risk-scoring API requirements in preparation for end-to-end integration.

## Week 7 (14–20 September) — Risk API and launch form

* Shared the scoring API integration with Parmeet. The launch form work that began on 18 September connected four inputs to the assessment: event name, proposed date, industry and audience tags.

## Week 8 (21–27 September) — Submission and response

* The team reached the scoring API milestone scheduled for 24 September. My part of the submission flow was to send the launch details to `POST /api/analyze` and use the returned report identifier to connect a submission with its assessment.

## Week 9 (28 September–4 October) — Launch form handoff

* The Gantt chart marks the launch submission interface complete, with a target of 29 September. The form hands the proposed date and audience tags to the backend so the dashboard can show the conflicts for that particular launch.

## Week 10 (5–11 October) — API and database integration

* My integration-testing assignment began on 5 October. The main check was whether one valid request produced both a submission and a linked collision report in the local SQLite database.

## Week 11 (12–18 October) — End-to-end assessment

* The team reached the frontend–backend integration milestone scheduled for 16 October. The assessment that starts in the form now ends with both a displayed result and a saved report. The API/database test track continued beyond this milestone.

## Week 12 (19–25 October) — Invalid submissions

* The API test scope included a malformed date. The expected outcome was HTTP 422 before either a submission or a report was written. This case checks that a rejected request cannot leave a partial record.

## Week 13 (26 October–1 November) — Report retrieval

* A second persistence case followed a saved report by ID. The check was whether the retrieved assessment still referred to the original submission and preserved its score and competing events.

## Week 14 (2–8 November) — Test-case sheet and calendar scope

* Uploaded the project test-case sheet on 4 November. It covered the analysis endpoint, reports, event retrieval and scoring. Google/Outlook calendar synchronization was removed from my delivery scope.

## Week 15 (9–15 November) — Event retrieval checks

* The API/database test scope also covered the catalogue used by the analyzer. The September prototype explored a seven-day window on either side. The delivered analyzer uses fourteen days on either side, so the relevant boundary cases are events 14 and 15 days away.

## Week 16 (16–22 November) — Preparing the test evidence

* My continuing assignment was API/database testing as the team entered final documentation. The sheet needed to distinguish a scoring result reproduced from stored events from an HTTP request exercised against a running server.

## Week 17 (23–29 November) — Test results and deployment diagram

* Uploaded the filled 15-case [test sheet](../../docs/TestCaseEvCol/EvCol_Test_Cases_filled.pdf), the updated schedule and a deployment diagram on 25 November. The sheet records direct scoring checks against SQLite data and identifies API/UI cases assessed by replay or code review. Latency testing was scheduled for 26–29 November.

## Week 18 (30 November–1 December) — Final delivery

* The 1 December handoff included the backend workflow, filled test sheet and deployment documentation. The final report records latency measurement as outstanding, so there is no measured response-time result to report.
