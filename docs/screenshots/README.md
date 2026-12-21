Add your screenshots here after running the app, then keep the file names below so the main README displays them:

- dashboard.png      (Dashboard page)
- bug-list.png       (All bugs with filters)
- report-bug.png     (Report a bug form)
- bug-details.png    (Single bug details)
- mobile.png         (Mobile / narrow view)

# 🐞 Bug Tracking and Reporting System

A full-stack MERN application designed to help development teams report, track, manage, and resolve software bugs efficiently.

The application provides a centralized platform where users can report bugs, assign priorities, track their status, search and filter issues, and monitor bug statistics through an interactive dashboard.

---

## 1. Project Overview

**Project Name:** Bug Tracking and Reporting System

**Technology Stack:** MongoDB, Express.js, React.js, Node.js

**Problem Statement:**

During software development, identifying and tracking bugs manually can become difficult. Important issues may be missed, updates can be delayed, and developers may struggle to monitor bug resolution progress.

This project solves that problem by providing a centralized bug management system with CRUD operations, search, filters, validation, and dashboard statistics.

## 2. Features and Functionality

- **Dashboard:** Displays total bugs, open bugs, resolved bugs, and statistics.
- **Report a Bug:** Allows users to submit bugs with detailed information.
- **Bug Management:** View, edit, update, and delete reported bugs.
- **Unique Bug ID:** Automatically generates IDs such as `BUG-0001`.
- **Priority Management:** Low, Medium, High, and Critical.
- **Severity Management:** Minor, Major, and Critical.
- **Status Tracking:** Open, In Progress, Resolved, Closed, and Reopened.
- **Search Functionality:** Search bugs using their title or Bug ID.
- **Filters:** Filter bugs by status, priority, severity, and category.
- **Sorting:** Sort bugs by newest or oldest.
- **Form Validation:** Validates required fields and input values.
- **Error Handling:** Displays appropriate messages when API requests fail.
- **Responsive UI:** Supports desktop and smaller screen layouts.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Node.js | JavaScript runtime |
| Express.js | Backend REST APIs |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| Vite | Frontend development server |
| JavaScript | Application logic |
| CSS | Styling and responsive design |
| Git & GitHub | Version control and project hosting |

## 4. Project Architecture

The application follows a client-server architecture.

```text
React (Client :5173)
       |
       | /api proxy
       v
Express (Server :5000)
       |
       v
Mongoose
       |
       v
MongoDB (bug_tracking_db)
```

### Project Folder Structure

```text
bug-tracking-system/
│
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── assets/
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   └── server.js
│
├── docs/
│   ├── screenshots/
│   └── CODE0_USAGE_LOG.md
│
├── package.json
├── README.md
└── .gitignore
```

### Request Flow

1. The user interacts with a React page or component.
2. The frontend sends an API request through `services/api.js`.
3. Express receives the request through the appropriate route.
4. Validation middleware checks the input.
5. The controller processes the request.
6. Mongoose communicates with MongoDB.
7. MongoDB returns the requested data.
8. Express sends a JSON response to React.
9. The frontend updates the user interface.

Errors are handled using centralized error-handling middleware.

## 5. Database Structure

**Database Name:** `bug_tracking_db`

**Main Collection:** `bugs`

| Field | Description |
|---|---|
| bugId | Automatically generated unique bug ID |
| title | Bug title |
| description | Detailed bug description |
| stepsToReproduce | Steps to reproduce the issue |
| expectedResult | Expected behavior |
| actualResult | Actual behavior |
| priority | Low, Medium, High, Critical |
| severity | Minor, Major, Critical |
| category | UI, Backend, Database, Performance, Security, Other |
| status | Open, In Progress, Resolved, Closed, Reopened |
| reportedBy | Name of the reporter |
| assignedTo | Assigned developer |
| dateReported | Date when bug was reported |
| createdAt | Record creation timestamp |
| updatedAt | Last update timestamp |

A separate `counters` collection supports automatic bug ID generation.

## 6. Installation and Setup

### Prerequisites

Install the following:

- Node.js 18 or newer
- npm
- MongoDB Community Server or MongoDB Atlas
- Visual Studio Code

Check Node.js and npm:

```bash
node -v
npm -v
```

### Step 1: Clone the Repository

```bash
git clone https://github.com/AkankshaKorhale/bug-tracking-system.git
```

### Step 2: Open the Project Folder

```bash
cd bug-tracking-system
```

### Step 3: Install Dependencies

```bash
npm run install-all
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the `server` folder by copying `server/.env.example`.

Add your local MongoDB configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/bug_tracking_db
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, replace the `MONGO_URI` with your own Atlas connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

## 7. How to Run the Application

From the root project folder, execute:

### Option A: Run Both Frontend and Backend Together

```bash
npm run dev
```

Frontend:

http://localhost:5173

Backend:

http://localhost:5000

Backend Health Check:

http://localhost:5000/api/health

### Option B: Run Separately

**Terminal 1 – Backend**

```bash
cd server
npm run dev
```

**Terminal 2 – Frontend**

```bash
cd client
npm run dev
```

### Optional: Insert Sample Data

```bash
npm run seed
```

**Warning:** The seed script deletes existing bug records before inserting sample data. Use it only when you are comfortable replacing existing records.

## 8. API Documentation

**Base URL:**

```text
http://localhost:5000/api
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/bugs` | Retrieve all bugs |
| GET | `/bugs/stats` | Retrieve dashboard statistics |
| GET | `/bugs/:id` | Retrieve a particular bug |
| POST | `/bugs` | Create a new bug |
| PUT | `/bugs/:id` | Update a bug |
| PATCH | `/bugs/:id` | Partially update a bug |
| DELETE | `/bugs/:id` | Delete a bug |

### Example API Request

Create a bug:

```http
POST /api/bugs
Content-Type: application/json
```

Example JSON:

```json
{
  "title": "Login button does not work",
  "description": "The login button does not respond after entering valid credentials.",
  "stepsToReproduce": "1. Open the login page.\n2. Enter valid credentials.\n3. Click Login.",
  "expectedResult": "User should be redirected to the dashboard.",
  "actualResult": "Nothing happens after clicking Login.",
  "priority": "High",
  "severity": "Major",
  "category": "UI",
  "reportedBy": "Priya",
  "assignedTo": "Rahul Verma"
}
```

### Example Filtered Request

```text
GET /api/bugs?status=Open&priority=High&search=login&sort=oldest
```

### HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Validation error |
| 404 | Resource not found |
| 409 | Duplicate value |
| 500 | Internal server error |

## 9. Application Screenshots

The following screenshots demonstrate the main application interfaces.

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Bug List

![Bug List](docs/screenshots/bug-list.png)

### Report a Bug

![Report Bug](docs/screenshots/report-bug.png)

### Bug Details

![Bug Details](docs/screenshots/bug-details.png)

*Replace these image paths with your actual screenshot files, using the exact filenames shown above.*

## 10. Testing and Debugging

The following manual testing activities should be performed:

- [ ] Create a bug with valid information.
- [ ] Verify that a unique Bug ID is generated.
- [ ] Submit an empty form and verify validation messages.
- [ ] Retrieve and view bug details.
- [ ] Edit an existing bug.
- [ ] Update bug status.
- [ ] Delete a bug after confirmation.
- [ ] Search bugs by title and Bug ID.
- [ ] Apply individual and combined filters.
- [ ] Test newest and oldest sorting.
- [ ] Verify dashboard statistics.
- [ ] Test application behavior when the backend is unavailable.
- [ ] Check responsive layout on smaller screens.

Only mark tests complete after performing them.

## 11. AI Development Experience – Code0

**AI Development Tool:** Code0 VS Code Extension

Code0 was used as an AI-assisted development tool during the development of this application.

It can assist with understanding project architecture, generating components, API development, debugging, refactoring, and testing.

### Code0 Development Activities

Document 3–5 activities you actually performed using Code0.

For each activity, include:

1. Development task.
2. Prompt given to Code0.
3. Suggestions provided by Code0.
4. What was independently verified.
5. Final outcome.

Detailed activity records are maintained in:

`docs/CODE0_USAGE_LOG.md`

**Note:** Include only genuine Code0 usage activities and verified outcomes.

## 12. Known Limitations

- The application does not currently include user authentication.
- Reporter and developer names are plain text fields.
- Bug attachments and comment threads are not supported.
- Automated testing has not yet been implemented.
- Developer suggestions use sample data.

## 13. Future Enhancements

- User authentication using JWT.
- Role-based access control.
- Bug comments and file attachments.
- Email notifications.
- Automated testing using Jest and Supertest.
- Docker containerization.
- Advanced reporting and analytics.

## 14. GitHub Repository

**Project Repository:**

https://github.com/AkankshaKorhale/bug-tracking-system

## 15. License

This project is licensed under the MIT License.

---

**Developed as a MERN Stack Full-Stack Technical Assignment.**