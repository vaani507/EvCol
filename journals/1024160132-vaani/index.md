# Weekly Progress Journal — Vaani Mehta (Roll No: 1024160132)

**Project Name:** Event Collision Detector: Predictive Launch-Window Intelligence

The dates follow the 2026 [team Gantt chart](../../docs/GanttChartEvCol/EvCol_Gantt_Chart.pdf). Weeks 7–18 are a retrospective based on assigned work, project files and dated repository updates. The chart gives target dates for completed tasks.

## Week 1 (3–9 August) — Project Inception & Ideation

* Formed the team for the UCS503 Software Engineering project.
* Guided the team's brainstorming sessions to finalize our project concept: Event Collision Detector (a predictive scheduling platform)
* Researched external event APIs (Eventbrite, PredictHQ) to serve as data sources for scheduled pull requests.

## Week 2 (10–16 August) — Git Repository Setup & CI/CD Structure

* Initialized the team's GitHub repository from the course template.
* Set up local git environments, established branching workflows, and created the project folder structure.

## Week 3 (17–23 August) — Pitch Slide Deck & Use-Case Drafting

* Designed and created the project pitch presentation deck, using a professional palette, typography, and layout spacing.
* Drafted the primary actors for the system, identifying the Event Organiser, System Administrator, and External Event Sources.

## Week 4 (24–30 August) — LaTeX Proposal & UML Use Case Diagram

* Handled the drafting and typesetting of the LaTeX project proposal document.
* Coded and designed the standalone UML Use Case Diagram from scratch.
* Handled actor coordinates, boundaries, and labeled arrows for <<include>> (Search Competing Events to Detect Collision) and <<extend>> (View Collision Report to Modify Event Schedule) relationships.
* Managed remote repository branch pushes and git operations for the team.

## Week 5 (31 August–6 September) — Initial Prototype Planning

* Helped design the app icon and screen layout before implementation.
* Architected and implemented the FastAPI backend backed by SQLite.
* Integrated the Nager.Date API and set up local execution environments for seamless demonstration.

## Week 6 (7–13 September) — Prototype Implementation, System Modeling & Comprehensive Report

* Drafted the mid-semester prototype report to the departmental format. The [prototype report](../../project-report-prototype-stage/report.pdf) was added to the repository on 16 September.
* Wrote the frontend JavaScript code to properly interface with the FastAPI backend
* Changed the UI to custom EvCol theme (dark forest green, warm orange, cream) and responsive glassmorphic UI without any external CSS framework.
* Connected the "Event Radar" and "Dashboard" views to dynamically display seeded external events.

## Week 7 (14–20 September) — Ranking alternative weekdays

* My recommendation work reached its scheduled end on 20 September. The engine compares weekdays within 30 days on either side of the proposed launch and returns up to three low-scoring alternatives for the dashboard.

## Week 8 (21–27 September) — Dashboard integration

* Connected the dashboard workflow to the shared scoring API. The dashboard task had a 26 September target and is marked complete in the Gantt chart. The interface brings the submitted launch, its risk level and competing events into one view.

## Week 9 (28 September–4 October) — Connecting dashboard views

* The dashboard read the same assessment that supplied the conflict list and suggested weekdays. My interface work supported the handoff from Jaskaran’s launch form to Parmeet’s risk and recommendation displays.

## Week 10 (5–11 October) — Interactive dashboard milestone

* The dashboard milestone scheduled for 8 October joined the launch form, score explanation and suggested dates. A planner could compare the score of a suggested weekday with the original launch score before deciding whether to move.

## Week 11 (12–18 October) — Frontend and backend integration

* Shared the integration milestone scheduled for 16 October. The dashboard requests available events through `/api/events` and submits a proposed launch through `/api/analyze`.

## Week 12 (19–25 October) — GitHub Actions scope

* My CI/CD assignment began on 19 October. The existing GitHub Actions workflow builds and publishes the MkDocs project documentation. Automated application tests were still a separate task.

## Week 13 (26 October–1 November) — Class and sequence models

* Added the class model on 27 October and the updated sequence diagram on 28 October. The class model identifies the records involved in an assessment, while the sequence diagram shows the order of calls that produces a report.

## Week 14 (2–8 November) — Test documentation and CI

* The 4 November test sheet gave the team a set of cases for future automation. My CI/CD track still covered the documentation workflow. The scoring, API and browser cases had to be checked separately.

## Week 15 (9–15 November) — Historical validation scope

* My planned validation task was to compare a score with known competing events around a past launch. The comparison needs a reference assessment and sufficient event coverage to judge whether the risk label fits.

## Week 16 (16–22 November) — Preparing the demonstration

* Final documentation and demonstration work opened on 16 November. The launch walkthrough followed one assessment from form submission to a risk explanation and then compared the original date with the suggested weekdays.

## Week 17 (23–29 November) — Application completion and deployment

* Completed the application update on 24 November, including Campus mode and Saturnalia schedule ingestion. Deployed EvCol to Vercel on 29 November. Historical launch validation was scheduled for this week; the project records contain no measured agreement with historical outcomes.

## Week 18 (30 November–1 December) — Project handoff

* On 30 November, updated the project documentation with the live app link and instructions for launch analysis and Campus mode. The team’s submission deadline was 1 December. I added the [final report](../../project-report-final/EvCol_Final_Report.pdf) and its LaTeX source to the repository on 2 December.
