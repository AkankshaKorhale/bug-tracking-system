# Bug Tracking and Reporting System

## 1. Project Overview

The **Bug Tracking and Reporting System** is a web-based application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The main purpose of this application is to help users report, track, manage, and monitor software bugs in one centralized system.

It provides an easy-to-use interface where users can submit bug reports, view reported bugs, update bug details, change bug statuses, and delete bug records.

## 2. Problem Statement

During software development, developers may face difficulties managing bugs through emails, spreadsheets, or manual records.

This can result in:
- Difficulty tracking reported bugs.
- Delays in resolving issues.
- Missing or duplicated bug reports.
- Lack of proper status monitoring.
- Difficulty managing bug information.

This project provides a centralized platform to make bug reporting and tracking easier and more organized.

## 3. Features

The application includes the following features:

- **Dashboard:** Displays an overview of bug statistics.
- **Report a Bug:** Allows users to submit new bug reports.
- **View All Bugs:** Displays all reported bugs.
- **Search Bugs:** Search bugs using relevant information.
- **Filter Bugs:** Filter bugs based on status and other available fields.
- **Sort Bugs:** Sort bug records.
- **Bug Details:** View complete information about an individual bug.
- **Edit Bug:** Update existing bug information.
- **Delete Bug:** Remove bug records after confirmation.
- **Form Validation:** Validates required fields before submission.
- **Error Handling:** Handles API errors and invalid requests.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL database |
| Express.js | Backend framework |
| React.js | Frontend user interface |
| Node.js | JavaScript runtime |
| Mongoose | MongoDB object modeling |
| Vite | Frontend development and build tool |
| CSS | Application styling |
| JavaScript | Application functionality |
| Git and GitHub | Version control and project hosting |

## 5. System Architecture

The application follows a client-server architecture.

1. **React Frontend:** Provides the user interface.
2. **Express.js Backend:** Handles API requests.
3. **Node.js:** Runs the backend application.
4. **Mongoose:** Connects the backend with MongoDB.
5. **MongoDB:** Stores bug information.

### Application Flow

```text
          User
           |
           v
     React Frontend
       (Port 5173)
           |
           v
      Express API
       (Port 5000)
           |
           v
        Mongoose
           |
           v
        MongoDB
    (bug_tracking_db)
```

## 6. Project Folder Structure

```text
bug-tracking-system/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
│
├── server/
│   ├── config/
│   │   ├── db.js
│   │   └── constants.js
│   │
│   ├── controllers/
│   │   └── bugController.js
│   │
│   ├── middleware/
│   │   ├── validateBug.js
│   │   └── errorHandler.js
│   │
│   ├── models/
│   │   ├── Bug.js
│   │   └── Counter.js
│   │
│   ├── routes/
│   │   └── bugRoutes.js
│   │
│   ├── seed.js
│   ├── server.js
│   └── .env.example
│
├── docs/
│   ├── screenshots/
│   └── CODE0_USAGE_LOG.md
│
├── .gitignore
├── package.json
└── README.md
```

## 7. Database

**Database Name:** `bug_tracking_db`

The application uses MongoDB to store bug records.

The Bug collection stores information about reported bugs, such as:

- Bug ID
- Title
- Description
- Status
- Priority
- Category
- Assigned person (if supported)
- Creation and update dates

The exact fields depend on the Bug model implemented in the project.

## 8. Installation and Setup

### Prerequisites

Install the following software before running the application:

- Node.js (20.19+ or 22.12+)
- MongoDB
- Visual Studio Code
- Git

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

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/bug_tracking_db
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Make sure MongoDB is running on your computer.

**Important:** Do not upload your actual `.env` file to GitHub. Keep your database credentials private.

## 9. Run the Application

Open a terminal in the project root folder and execute:

```bash
npm run dev
```

The application will run at:

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

Open the frontend URL in your browser to use the application.

## 10. API Documentation

The backend provides REST APIs to manage bug records.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/bugs` | Get all bugs |
| POST | `/api/bugs` | Create a new bug |
| GET | `/api/bugs/stats` | Get bug statistics |
| GET | `/api/bugs/:id` | Get a bug by ID |
| PUT | `/api/bugs/:id` | Update a bug |
| DELETE | `/api/bugs/:id` | Delete a bug |
|PATCH	| `/api/bugs/:id`  |Partially update a bug | 

### HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Validation error |
| 404 | Resource not found |
| 409 | Duplicate value |
| 500 | Internal server error |

## 11. Application Screenshots

The following screenshots demonstrate the main application interfaces.

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Bug List

![Bug List](docs/screenshots/bug-list.png)

### Report a Bug

![Report a Bug](docs/screenshots/report-bug.png)

### Bug Details

![Bug Details](docs/screenshots/bug-details.png)

## 12. Testing

The following test cases can be used to verify the application.

| Test Case | Expected Result |
|---|---|
| Submit an empty bug form | Validation messages should appear |
| Submit valid bug details | Bug should be created successfully |
| View all bugs | Bug records should be displayed |
| Search for a bug | Matching results should appear |
| Filter bugs | Results should match selected filters |
| Update a bug | Updated information should be saved |
| Delete a bug | Bug should be removed after confirmation |
| Open a bug details page | Complete bug information should appear |
| Stop the backend and refresh | Application should display an appropriate error |

Mark each test as completed only after actually testing it.

## 13. Code0 AI-Assisted Development

The project documentation includes `docs/code0-usage.md` to record development activities involving Code0.

The log should contain:

- Actual prompts used.
- Suggestions or code explanations received.
- Independent verification performed.
- Final implementation outcomes.

Only include activities that were actually performed and verified.

## 14. Known Limitations

- The application currently focuses on basic bug reporting and management.
- User authentication and role-based access may require additional implementation.
- Email notifications are not included unless separately configured.
- The application requires a running MongoDB database.
- The project currently requires local setup unless a live deployment is configured.

## 15. Future Enhancements

Possible future improvements include:

- User authentication and authorization.
- Admin and developer roles.
- Email notifications for bug updates.
- Bug assignment to developers.
- Advanced analytics and reporting.
- File attachments for bug reports.
- Cloud deployment.

## 16. Live Demonstration

**Live Application URL:** To be added after deployment.

## 17. GitHub Repository

**GitHub Link:** https://github.com/AkankshaKorhale/bug-tracking-system

---

**Developed as a MERN Stack Technical Assignment.**