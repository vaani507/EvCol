# Weekly Progress Journal — Parmeet Singh (Roll No: 1024160021)

**Project Name:** Event Collision Detector: Predictive Launch-Window Intelligence

The dates follow the 2026 [team Gantt chart](../../docs/GanttChartEvCol/EvCol_Gantt_Chart.pdf). Weeks 7–18 are a retrospective based on assigned work, project files and dated repository updates. The chart gives target dates for completed tasks.

## Week 1 (3–9 August) — Dashboard Research

* Formed the team for the UCS503 Software Engineering project.
* Guided the team's brainstorming sessions to finalize our project concept: EvCol (Event Collision Detector).
* Researched the target frontend stack (Next.js, Tailwind CSS, and React.js) to plan a clean, modern launch-planning dashboard.

## Week 2 (10–16 August) — Software Architecture Definition

* Outlined how the dashboard passes a proposed launch to the backend for event retrieval and collision analysis.
* Identified the event fields needed for normalization, including date, industry and audience tags.

## Week 3 (17–23 August) — Slide Deck & Proposal Contributions

* Wrote the system architecture description and tech stack justifications for the project slide deck.
* Contributed backend logic and engine architecture sections to the LaTeX project proposal report.

## Week 4 (24–30 August) — Data Flow Diagrams

* Drew the context diagram showing the organizer submitting a proposed launch and receiving a collision report.
* Broke the flow into event ingestion, retrieval and risk detection in the [data flow diagrams](../../docs/diagrams/DataFlowDiagram).

## Week 5 (31 August–6 September) — Backend and Frontend Ideation and Basic Structure

* Contributed to the ideation and planning of the backend and frontend components of the project.
* Helped define the basic system structure, including user interactions, frontend workflow, backend responsibilities, and communication between components.
* Discussed the overall architecture and initial organization of the application to establish a clear foundation for further development.

## Week 6 (7–13 September) — Activity and ER Diagram Creation

* Designed and created the Activity Diagram to represent the end-to-end workflow of the system, including user input, validation, backend processing, collision analysis, and result generation.
* Designed and created the Entity-Relationship (ER) Diagram to represent the database structure and relationships between entities such as users, submitted events, external events, and collision reports.
* Prepared both diagrams for the prototype documentation. The activity and ER diagram files were added to the repository on 16 September.

## Week 7 (14–20 September) — Explaining the collision score

* My scoring task reached its scheduled end on 19 September. The result combines a numeric score with the events that contributed to it, so an organizer can see which nearby event had the greatest effect.

## Week 8 (21–27 September) — Risk results on the dashboard

* Shared the scoring API milestone with Jaskaran and took responsibility for displaying the result. The dashboard uses the risk label for a quick reading and the ranked list of competing events to explain that label.

## Week 9 (28 September–4 October) — Conflicting events and alternative dates

* The Gantt chart marks the conflicting-event display complete, with a target of 3 October. My next interface task was to show candidate weekdays alongside their scores so the organizer could compare them with the proposed launch.

## Week 10 (5–11 October) — Recommendation interface

* The dashboard milestone scheduled for 8 October brought the submission, conflict display and recommendations together. The recommendation view presents up to three candidate weekdays, ordered by score.

## Week 11 (12–18 October) — Scoring validation

* As end-to-end integration reached its 16 October milestone, my next responsibility was scoring validation. Boundary cases included the transitions from Low to Medium at 30 and from Medium to High at 65.

## Week 12 (19–25 October) — Date-window boundary cases

* The validation work included two otherwise identical events placed 14 and 15 days from a launch. This isolates the date filter: the first event is eligible to contribute and the second falls outside the search window.

## Week 13 (26 October–1 November) — Sequence model

* Contributed the October sequence-diagram draft for launch collision analysis. It follows the organizer’s submission through event retrieval, scoring and alternative-date selection before the dashboard receives the result.

## Week 14 (2–8 November) — Score limits and audience overlap

* The November test sheet gave concrete cases for my validation track. One case adds enough same-day events to exercise the score cap of 100. Another varies audience tags while holding the other event attributes constant.

## Week 15 (9–15 November) — Interpreting scoring errors

* The scoring review had two distinct questions: whether the implementation followed its rules and whether those rules matched an organizer’s judgement. The second question required labelled launch examples and remained open.

## Week 16 (16–22 November) — Pilot preparation

* Final documentation began while scoring validation continued. The proposed pilot asked a planner to identify the largest contributor and choose between the original date and a suggested weekday. These tasks would show whether the explanation was understandable.

## Week 17 (23–29 November) — Recorded scoring results

* The [filled test sheet](../../docs/TestCaseEvCol/EvCol_Test_Cases_filled.pdf) records that day 14 was included, day 15 was excluded and six same-day test events produced the capped score of 100. The Gantt chart scheduled usability testing for 26–30 November.

## Week 18 (30 November–1 December) — Final delivery

* The design and validation materials for the 1 December handoff included the activity, ER and sequence models and the recorded scoring cases. The final report describes the proposed usability trial. Participant feedback and pilot outcomes remain unverified.
