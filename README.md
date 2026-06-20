# ProManage | Mini Project Management Portal

A modern, sleek, and responsive full-stack task management web application. Built with **React (Vite)** on the frontend, **Node.js (Express)** on the backend, and **MySQL** for data persistence.

The application features a clean UI with card-based layouts, status filters, reactive form validations, loading skeletons, custom empty states, and a fully functional Light/Dark Theme toggle.

---

## Folder Structure

```text
o2h/ (project-root)
├── backend/
│   ├── config/
│   │   └── db.js            # MySQL connection pool & auto-init
│   ├── controllers/
│   │   └── taskController.js # Request handlers & validation logic
│   ├── models/
│   │   └── taskModel.js      # Raw SQL queries using mysql2/promise
│   ├── routes/
│   │   └── taskRoutes.js     # Express routes definitions
│   ├── server.js             # Express app entry point
│   ├── .env                  # Backend credentials config
│   └── schema.sql            # Database schema reference script
│
└── frontend/
    ├── src/
    │   ├── components/       # Reusable components (Navbar, Cards, Filters, Spinner, etc.)
    │   ├── pages/            # Page layouts (Dashboard, AddTask)
    │   ├── services/         # Axios API connection layer
    │   ├── App.jsx           # Main routing & theme provider
    │   ├── index.css         # Custom Vanilla CSS Design System
    │   └── main.jsx          # React DOM render mounting point
    ├── index.html            # Core HTML entry & SEO meta configurations
    ├── vite.config.js        # Vite configurations
    └── .env                  # Frontend environment settings
```

---

## Setup Steps

### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **MySQL Server** (running locally on port 3306)

### 2. Database Configuration
Ensure MySQL service is active.
The backend features **Automatic Database Scaffolding**. On startup, the backend automatically creates the database `project_management` and the `tasks` table if they do not exist.

1. Open `backend/.env` and verify/update your MySQL credentials:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=Karthik@123
   DB_NAME=project_management
   ```

### 3. Install & Start Backend Server
From the project root:
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server (runs on http://localhost:5000)
npm start
```
*For development mode with live reloading, you can run:*
```bash
npm run dev
```

### 4. Install & Start Frontend Client
Open a new terminal window at the project root:
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the Vite development server (runs on http://localhost:5173)
npm run dev
```

---

## API Documentation

All request payloads and response bodies use JSON formatting.

| HTTP Method | Endpoint | Description | Request Body | Response Status |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/tasks` | Returns all tasks ordered by creation date descending | *None* | `200 OK` |
| **POST** | `/tasks` | Creates a new task | `{ "title": "...", "description": "...", "status": "..." }` | `201 Created` |
| **PUT** | `/tasks/:id` | Updates a task status | `{ "status": "Completed" }` | `202 Accepted / 200 OK` |
| **DELETE** | `/tasks/:id` | Deletes a task by ID | *None* | `200 OK` |

### Sample POST Request payload:
```json
{
  "title": "Build Login Page",
  "description": "Create a responsive login page using CSS variables and HTML5 structures.",
  "status": "Pending"
}
```

---

## Assumptions & Design Choices

1. **MySQL Auto-Initialization**: The database setup connects without a target DB first to run a `CREATE DATABASE IF NOT EXISTS` statement, followed by a `CREATE TABLE IF NOT EXISTS` script. This removes the manual database installation step, enabling the app to run immediately as long as port 3306 credentials are correct.
2. **State-based Page Routing**: Page switching is implemented using React state transitions. This avoids installing `react-router-dom`, resulting in cleaner, highly performant, and bug-free page loads.
3. **Responsive Vanilla CSS variables**: The design system uses CSS Custom Properties to switch between Light and Dark mode instantly. Hover transitions and grid layouts adjust automatically to all viewport widths (mobile, tablet, and desktop).
4. **Form validations**: Validation checks are implemented both in the frontend (preventing submit on empty title or description shorter than 20 characters) and backend controller (verifying input parameters to protect DB entries).
