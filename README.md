# Event Collision Detector (EvCol)

EvCol helps product teams choose lower-risk launch dates and helps college teams avoid scheduling conflicts. It explains which events contribute to a risk score and suggests alternatives when available.

[Open the live Event Collision Detector](https://event-collision-detector.vercel.app/) · [View the source code](https://github.com/vaani507/EvCol/tree/main/code)

## Launch date analysis

1. Enter a launch name, proposed date, industry, and audience tags.
2. The backend compares the proposed launch with events in a **14-day window on either side** of the date. The event catalogue combines seeded industry events with public holidays from Nager.Date for India, the United Kingdom, and the United States.
3. The scoring engine multiplies four factors for each event: date proximity, industry similarity, audience-tag overlap, and event magnitude. It adds the weighted contributions and caps the result at 100. The report shows the score, risk level, and the events that contributed most.
4. The engine scores weekdays within **30 days on either side** of the proposed date and returns up to three of the lowest-scoring alternatives. The backend saves the launch submission and report for later retrieval.

| Score | Risk level |
| --- | --- |
| Below 30 | Low |
| 30 to below 65 | Medium |
| 65 to 100 | High |

## Campus mode

Switch to **Campus mode** and register a team event with its college, team, event name, category, date, start and end times, and location. Each college has a separate event board.

- **Conflict detection.** Events on the same college board conflict when their time ranges intersect, even across venues. Back-to-back events do not conflict.
- **Risk analysis.** The score uses the number of conflicts and the largest overlap as a share of the event's duration. Category weights are 1.0× for Cultural, 1.15× for Business, and 1.3× for Technical events.
- **Rescheduling.** The app checks same-day start times at 30-minute intervals and can suggest up to three lower-risk slots. Applying a suggestion to a registered event preserves its date and duration.
- **Saturnalia sync.** The app imports the public Saturnalia schedule into the Thapar Institute board and converts event times to India Standard Time. Imported events are read-only. If an imported event has no valid end time, it triggers a conflict only when start times match.

## Architecture and deployment

| Layer | Implementation |
| --- | --- |
| Frontend | HTML, CSS, and JavaScript. The build copies the site and public assets to `dist`. |
| API | Python and FastAPI, with Pydantic request validation. Launch analysis uses `POST /api/analyze`. Campus registration and rescheduling use `/api/campus/events` routes. |
| Data | SQLAlchemy, with SQLite by default for local development and persistent PostgreSQL on Vercel. |
| Event sources | Seeded industry events and Nager.Date holidays for launch analysis. Team registrations and Saturnalia imports for Campus mode. |
| Hosting | GitHub Pages publishes this project documentation. Vercel serves the interactive frontend and FastAPI backend on the same domain. |

Both modes follow the same request flow. The browser sends the form data to FastAPI, the backend loads the relevant events from the database, and the scoring logic returns conflicts and alternatives for the browser to display.

For a Vercel deployment, set `DATABASE_URL` or `POSTGRES_URL` to a persistent PostgreSQL connection string in the Vercel project. From the repository root, run `npx vercel --prod`. The backend creates its tables and seeds external events at startup. Use `POST /api/ingest` to refresh public holidays.

## Project materials

| Material | Link |
| --- | --- |
| Proposal | [Project proposal PDF](https://github.com/vaani507/EvCol/blob/main/project-proposal/EvCol.pdf) |
| Prototype | [Prototype report](https://github.com/vaani507/EvCol/blob/main/project-report-prototype-stage/report.pdf) · [Prototype presentation](https://github.com/vaani507/EvCol/blob/main/project-report-prototype-stage/EvCol-Prototype_ppt.pdf) |
| System design | [Activity, class, sequence, ER, data flow, and deployment diagrams](https://github.com/vaani507/EvCol/tree/main/docs/diagrams) |
| Testing | [Completed test case document](https://github.com/vaani507/EvCol/blob/main/docs/TestCaseEvCol/EvCol_Test_Cases_filled.pdf) |
| Project plan | [Gantt chart](https://github.com/vaani507/EvCol/blob/main/docs/GanttChartEvCol/EvCol_Gantt_Chart.pdf) |
