# BugTracker - Bug Tracking and Reporting System (MERN)

A full-stack web application for reporting software bugs, assigning them to developers, prioritising issues and following each bug until it is resolved. Built with **MongoDB, Express.js, React and Node.js**.

## 1. Problem statement
Software teams often track bugs in chats, spreadsheets or emails. Reports are incomplete, nobody knows who owns a bug, and it is hard to see what is still open. This project gives a team one place to report bugs with all the details needed to reproduce them, assign an owner, set priority and severity, track status and see the overall health of the project on a dashboard.

## 2. Features
- **Dashboard:** total, open, in-progress, resolved and critical-priority counts, status donut chart, priority and category bar charts, recent bug reports. Stat cards link to a pre-filtered bug list.
- **Bug reporting:** title, description, steps to reproduce, expected/actual result, priority, severity, category, reported by, assigned developer, date reported.
- **Full CRUD:** create, list, view, edit, delete (with confirmation) and change status (from the list or the details page).
- **Statuses:** Open, In Progress, Resolved, Closed, Reopened.
- **Search and filters:** search by title or bug ID (e.g. `BUG-0003`), filter by status, priority, severity and category, sort newest/oldest, pagination.
- **Validation:** the same rules on the form (instant feedback) and on the server (never trusts the client).
- **UX:** loading indicators, error messages with retry, empty states, toast notifications, modals, responsive layout with a mobile menu.

## 3. Technologies used
| Layer | Technology |
|---|---|
| Frontend | React 18, React Router 6, Vite, plain CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Tools | VS Code, Code0 VS Code extension, nodemon, concurrently |

Charts are drawn with SVG/CSS, so no chart library is needed.

## 4. Project architecture
```
React (client, :5173)  --/api proxy-->  Express (server, :5000)  --Mongoose-->  MongoDB (bug_tracking_db)
```
```
bug-tracking-system/
├── client/                     React app (Vite)
│   └── src/
│       ├── components/         Layout, BugForm, Modal, Badge, Charts, Toast ...
│       ├── pages/              Dashboard, BugList, ReportBug, BugDetails, NotFound
│       ├── services/           api.js (fetch wrapper), constants.js, format.js
│       ├── assets/
│       ├── App.jsx             Routes
│       ├── main.jsx            Entry point
│       └── styles.css          All styling
├── server/
│   ├── config/                 db.js (MongoDB connection), constants.js (allowed values)
│   ├── controllers/            bugController.js (request logic)
│   ├── middleware/             validateBug.js, errorHandler.js
│   ├── models/                 Bug.js, Counter.js
│   ├── routes/                 bugRoutes.js
│   ├── seed.js                 Optional sample data
│   └── server.js               App entry point
├── docs/                       Code0 log and screenshots
├── README.md
└── .gitignore
```
**Request flow:** page/component -> `services/api.js` -> Express route -> `validateBug` middleware -> controller -> Mongoose model -> MongoDB -> JSON response -> UI. Any error goes to `errorHandler`, which returns a consistent JSON error.

## 5. Database structure
Database: `bug_tracking_db` - Collection: `bugs` (created automatically on first insert).

| Field | Type | Rules |
|---|---|---|
| bugId | String | Auto-generated, unique (`BUG-0001`...) |
| title | String | Required, 5-150 chars |
| description | String | Required, 10-5000 chars |
| stepsToReproduce | String | Required, 5-5000 chars |
| expectedResult | String | Required |
| actualResult | String | Required |
| priority | String | Low, Medium, High, Critical (default Medium) |
| severity | String | Minor, Major, Critical (default Major) |
| category | String | UI, Backend, Database, Performance, Security, Other |
| status | String | Open, In Progress, Resolved, Closed, Reopened (default Open) |
| reportedBy | String | Required |
| assignedTo | String | Optional, default `Unassigned` |
| dateReported | Date | Default: now, cannot be in the future |
| createdAt / updatedAt | Date | Added by Mongoose timestamps |

A small helper collection `counters` stores the number used to build `bugId`.

## 6. Installation

### Prerequisites
- [Node.js](https://nodejs.org) 18 or newer (check with `node -v`)
- MongoDB - choose one:
  - **Local:** install [MongoDB Community Server](https://www.mongodb.com/try/download/community) and make sure the service is running (default `mongodb://127.0.0.1:27017`).
  - **Cloud (no install):** create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas), allow your IP, and copy the connection string.

### Steps
```bash
# 1. Open the project folder in VS Code, then in the terminal:
cd bug-tracking-system

# 2. Install everything (root + server + client)
npm run install-all
```
The server already has a `server/.env` file. If you use Atlas, open it and replace `MONGO_URI` with your connection string, for example
`mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/bug_tracking_db`.
(If `.env` is missing, copy `server/.env.example` to `server/.env`.)

## 7. How to run
### Option A - one command (recommended)
```bash
npm run seed    # optional: adds 12 sample bugs (deletes existing bugs first)
npm run dev     # starts API on :5000 and React app on :5173
```
Open **http://localhost:5173**

### Option B - two terminals
```bash
# Terminal 1 - backend
cd server
npm run dev

# Terminal 2 - frontend
cd client
npm run dev
```
Health check: http://localhost:5000/api/health

## 8. API documentation
Base URL: `http://localhost:5000/api`. All responses are JSON with a `success` flag.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/bugs` | List bugs. Query: `search`, `status`, `priority`, `severity`, `category`, `sort` (`newest`/`oldest`), `page`, `limit` |
| GET | `/bugs/stats` | Dashboard numbers: totals, counts by status/priority/severity/category, 5 most recent bugs |
| GET | `/bugs/:id` | One bug by Mongo `_id` or by `bugId` (e.g. `BUG-0001`) |
| POST | `/bugs` | Create a bug (returns 201) |
| PUT / PATCH | `/bugs/:id` | Update one or more fields, e.g. `{ "status": "Resolved" }` |
| DELETE | `/bugs/:id` | Delete a bug |

**Example - create**
```http
POST /api/bugs
Content-Type: application/json

{
  "title": "Login button does nothing on Safari",
  "description": "Clicking Sign in has no effect on Safari 17.",
  "stepsToReproduce": "1. Open /login\n2. Enter valid details\n3. Click Sign in",
  "expectedResult": "User is redirected to the dashboard",
  "actualResult": "Nothing happens",
  "priority": "High",
  "severity": "Major",
  "category": "UI",
  "reportedBy": "Priya",
  "assignedTo": "Rahul Verma"
}
```

**Example - filtered list:** `GET /api/bugs?status=Open&priority=High&search=login&sort=oldest&page=1&limit=10`

**Status codes:** `200` OK, `201` created, `400` validation error / invalid JSON / invalid id, `404` bug or route not found, `409` duplicate value, `500` server error.

**Validation error example**
```json
{ "success": false, "message": "Validation failed", "errors": { "title": "Title is required" } }
```

## 9. Screenshots
Add your screenshots to `docs/screenshots/` after running the app (see the README in that folder).

| Dashboard | All bugs |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Bug list](docs/screenshots/bug-list.png) |
| **Report a bug** | **Bug details** |
| ![Report](docs/screenshots/report-bug.png) | ![Details](docs/screenshots/bug-details.png) |

## 10. Testing details
Manual test checklist (tick these off yourself and note the date):

- [ ] **Create:** report a bug with valid data -> appears in list, gets `BUG-000N`.
- [ ] **Validation:** submit an empty form -> field errors appear; send an invalid body with Postman/curl -> `400`.
- [ ] **Read:** list loads; clicking a title opens details with all fields.
- [ ] **Update:** edit a bug in the modal; change status from the list dropdown and from the details page.
- [ ] **Delete:** delete asks for confirmation, then the bug disappears and dashboard counts drop.
- [ ] **Search:** search by part of a title and by `BUG-0003`.
- [ ] **Filters:** status, priority, severity, category and sort newest/oldest, individually and combined.
- [ ] **Dashboard:** counts match the list; stat cards open the filtered list.
- [ ] **Errors:** stop the backend -> UI shows "Cannot reach the server" with a Try again button.
- [ ] **Responsive:** narrow the browser below 900px -> sidebar becomes a menu.

API checks with curl:
```bash
curl http://localhost:5000/api/bugs/stats
curl "http://localhost:5000/api/bugs?status=Open&search=login"
curl -X PATCH http://localhost:5000/api/bugs/BUG-0001 -H "Content-Type: application/json" -d '{"status":"Resolved"}'
```
The request validation and error-handling layer was also exercised without a database (empty body, invalid enum, empty PATCH, malformed JSON, unknown route) and returned the expected `400`/`404` responses.

## 11. Code0 AI development experience
See [`docs/CODE0_USAGE_LOG.md`](docs/CODE0_USAGE_LOG.md).

> Replace this paragraph with a short summary of your **real** Code0 usage: which tasks you used it for, what helped, what you had to correct or verify yourself. Copy 3-5 activities from the log (task, prompt, suggestions, what you verified, outcome).

## 12. Known limitations
- No user login or roles; "Reported by" and "Assigned developer" are plain text fields.
- No file/screenshot attachments or comment threads on bugs.
- No automated test suite yet (manual testing only).
- Developer names in the dropdown suggestions are sample data in `client/src/services/constants.js`.

## 13. Possible improvements
Authentication (JWT), role-based access, comments and attachments, email notifications, automated tests with Jest/Supertest, Docker setup.

## License
MIT
