# ⚡ NEXORA — Think Beyond. Move Forward.

\<p align="center">
&#x20; \<strong>A Modern Full-Stack Authentication Platform\</strong>
\</p>

\<p align="center">
&#x20; A clean, responsive and secure account registration and login experience built with React, Node.js, Express and Supabase PostgreSQL.
\</p>

\<p align="center">
&#x20; \<a href="[https://nexora-ten-self.vercel.app/](https://nexora-ten-self.vercel.app/)">🌐 Live Application\</a> •
&#x20; \<a href="[https://github.com/Thamizh-25/NEXORA](https://github.com/Thamizh-25/NEXORA)">💻 GitHub Repository\</a>
\</p>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Database Design](#-database-design)
- [API Documentation](#-api-documentation)
- [Installation and Setup](#-installation-and-setup)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [Deployment](#-deployment)
- [Security](#-security)
- [Future Enhancements](#-future-enhancements)
- [Useful Resources](#-useful-resources)
- [Author](#-author)

---

## 🚀 Overview

**NEXORA** is a full-stack web application designed to provide a modern and user-friendly authentication experience.

The application allows users to create an account, securely store their credentials, sign in using their registered email address and password, and access a personalized dashboard.

NEXORA combines a responsive React frontend with a Node.js and Express backend. Supabase PostgreSQL provides persistent user data storage, while bcryptjs protects passwords through hashing.

The project focuses on understanding how frontend and backend technologies communicate, how REST APIs process authentication requests, and how a cloud-hosted relational database can be integrated into a web application.

### 🎯 Project Objective

To develop a complete authentication application that demonstrates:

- Frontend development using React.
- Backend development using Node.js and Express.
- REST API development and integration.
- User registration and login functionality.
- Password hashing and database storage.
- PostgreSQL database connectivity.
- Cloud deployment of frontend and backend services.

---

## 🌐 Live Demo

| Component          | Link                                                                         |
| ------------------ | ---------------------------------------------------------------------------- |
| Live Frontend      | [https://nexora-ten-self.vercel.app/](https://nexora-ten-self.vercel.app/)   |
| GitHub Repository  | [https://github.com/Thamizh-25/NEXORA](https://github.com/Thamizh-25/NEXORA) |
| Backend Deployment | Add your Render service URL here                                             |
| Database           | Supabase PostgreSQL                                                          |

**Note:** The backend deployment URL should be added after confirming the public Render service URL. The frontend and backend must be configured to communicate with each other in production.

---

## ✨ Features

### 🔐 User Authentication

- Create a new account using name, email and password.
- Sign in using registered credentials.
- Password confirmation during registration.
- Duplicate email detection.
- Secure password hashing using bcryptjs.
- User information retrieved from PostgreSQL.

### ✅ Input Validation

- Prevents empty form submissions.
- Validates email address format.
- Enforces a minimum password length of six characters.
- Validates password confirmation.
- Restricts excessively long names.
- Displays meaningful validation and API error messages.

### 🖥️ Personalized Dashboard

- Displays the authenticated user's name.
- Displays registered email information.
- Provides a welcome message.
- Includes dashboard status cards.
- Supports logout functionality.

### 🎨 Modern User Interface

- Premium dark-themed design.
- Neon green and red accent colors.
- Responsive layout for different screen sizes.
- Password visibility toggle.
- Interactive registration and login tabs.
- Loading states and success/error feedback.
- Modern icons powered by Lucide React.

### ☁️ Cloud Integration

- Supabase PostgreSQL for persistent data storage.
- Vercel for frontend hosting.
- Render for backend hosting.

---

## 🖼️ Screenshots

Add screenshots of your actual application in the `screenshots` folder.

Suggested screenshots:

| Screenshot      | Description                        |
| --------------- | ---------------------------------- |
| `login.png`     | NEXORA login interface             |
| `register.png`  | New account registration interface |
| `dashboard.png` | Personalized dashboard             |
| `mobile.png`    | Responsive mobile interface        |

Once the screenshots are added, display them here using:

```md
![NEXORA Login](screenshots/login.png)
![NEXORA Registration](screenshots/register.png)
![NEXORA Dashboard](screenshots/dashboard.png)
```

---

## 🛠️ Technology Stack

### Frontend

| Technology       | Purpose                             |
| ---------------- | ----------------------------------- |
| React.js         | Building the user interface         |
| Vite             | Frontend development and build tool |
| JavaScript       | Application logic                   |
| CSS3             | Styling and responsive design       |
| Axios            | HTTP requests to the backend        |
| React Router DOM | Navigation and route management     |
| Lucide React     | Icons and visual elements           |

### Backend

| Technology | Purpose                                      |
| ---------- | -------------------------------------------- |
| Node.js    | JavaScript runtime                           |
| Express.js | Backend server and REST APIs                 |
| PostgreSQL | Relational database                          |
| Supabase   | Hosted PostgreSQL database                   |
| pg         | PostgreSQL database connectivity             |
| bcryptjs   | Password hashing                             |
| CORS       | Cross-origin request handling                |
| dotenv     | Environment variable management              |
| Nodemon    | Automatic backend restart during development |

### Deployment

| Platform | Purpose                |
| -------- | ---------------------- |
| Vercel   | Frontend deployment    |
| Render   | Backend deployment     |
| Supabase | Cloud database hosting |
| GitHub   | Source code management |

---

## 🏗️ System Architecture

NEXORA follows a client-server architecture.

```text
                 ┌─────────────────────┐
                 │       USER          │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │   REACT FRONTEND    │
                 │                     │
                 │ Login / Register    │
                 │ Form Validation     │
                 │ Dashboard           │
                 └──────────┬──────────┘
                            │
                     Axios HTTP Request
                            │
                            ▼
                 ┌─────────────────────┐
                 │   EXPRESS BACKEND   │
                 │                     │
                 │ POST /api/register  │
                 │ POST /api/login     │
                 │ Input Validation    │
                 │ Password Hashing    │
                 └──────────┬──────────┘
                            │
                     PostgreSQL Query
                            │
                            ▼
                 ┌─────────────────────┐
                 │ SUPABASE POSTGRESQL │
                 │                     │
                 │     users table     │
                 │                     │
                 │ id                  │
                 │ name                │
                 │ email               │
                 │ password            │
                 │ created_at          │
                 └─────────────────────┘
```

### How It Works

1. A user opens the NEXORA frontend.
2. The user enters registration or login details.
3. React validates the input.
4. Axios sends the request to the Express backend.
5. Express processes the request and validates the data.
6. The backend communicates with Supabase PostgreSQL.
7. During registration, bcryptjs hashes the password before storage.
8. During login, bcryptjs compares the entered password with the stored hash.
9. The backend returns a success or error response.
10. On successful login, the frontend stores the returned user information in session storage and navigates to the dashboard.

---

## 📂 Project Structure

```text
NEXORA/
│
├── backend/
│   ├── node_modules/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── Login.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

**Folder responsibilities:**

- `frontend/src/components/` — Reusable interface components.
- `frontend/src/pages/` — Login and dashboard pages.
- `frontend/src/App.jsx` — Application routing.
- `frontend/src/App.css` — Main application styling.
- `backend/server.js` — Express server, authentication routes and database connection.
- `backend/.env` — Private database configuration.
- `.gitignore` — Prevents sensitive files and unnecessary dependencies from being committed.

---

## 🗄️ Database Design

NEXORA uses **Supabase PostgreSQL** as its cloud database.

### Database Table: `public.users`

| Column     | Data Type   | Description                         |
| ---------- | ----------- | ----------------------------------- |
| id         | BIGINT      | Primary key with automatic identity |
| name       | VARCHAR(50) | User's full name                    |
| email      | VARCHAR     | User's email address; unique        |
| password   | TEXT        | Bcrypt-hashed password              |
| created_at | TIMESTAMPTZ | Account creation timestamp          |

### SQL Table Creation

If you need to recreate the table, execute the following SQL in the Supabase SQL Editor:

```sql
CREATE TABLE IF NOT EXISTS public.users (
    id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Database Workflow

- Registration inserts a new user record.
- Email addresses are stored in lowercase.
- A unique constraint prevents duplicate accounts.
- Passwords are stored as bcrypt hashes, not plain text.
- Login retrieves the account using its email address.
- The entered password is checked against the stored hash.

---

## 🔌 API Documentation

The backend exposes REST API endpoints through Express.js.

**Local API Base URL:**

```text
http://localhost:5000
```

### 1. Home Route

**Endpoint:** `GET /`

Checks whether the backend server is running.

Example response:

```json
{
  "success": true,
  "message": "Welcome to NEXORA API!",
  "status": "Server is running"
}
```

### 2. User Registration

**Endpoint:** `POST /api/register`

Creates a new user account.

Request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Successful response:

```json
{
  "success": true,
  "message": "Account created successfully! You can now sign in.",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

Possible HTTP status codes:

| Status | Meaning                      |
| ------ | ---------------------------- |
| 201    | Account created successfully |
| 400    | Invalid or missing input     |
| 409    | Email already registered     |
| 500    | Internal server error        |

### 3. User Login

**Endpoint:** `POST /api/login`

Authenticates an existing user.

Request body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Successful response:

```json
{
  "success": true,
  "message": "Login successful! Welcome to NEXORA.",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

Possible HTTP status codes:

| Status | Meaning                   |
| ------ | ------------------------- |
| 200    | Login successful          |
| 400    | Missing email or password |
| 401    | Invalid credentials       |
| 500    | Internal server error     |

---

## 💻 Installation and Setup

Follow these steps to run NEXORA on your local computer.

### Prerequisites

Install the following tools:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)
- A [Supabase](https://supabase.com/) account

### Step 1: Clone the Repository

Open your terminal and execute:

```bash
git clone https://github.com/Thamizh-25/NEXORA.git
```

Navigate to the project folder:

```bash
cd NEXORA
```

### Step 2: Configure the Backend

Navigate to the backend folder:

```bash
cd backend
```

Install the backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` folder.

Add your Supabase PostgreSQL connection string:

```env
DATABASE_URL=your_supabase_postgresql_connection_string
PORT=5000
```

**Important:** Replace the example value with your actual database connection string. Never upload this file to GitHub.

### Step 3: Configure the Database

1. Open your [Supabase Dashboard](https://supabase.com/dashboard).
2. Open your NEXORA project.
3. Navigate to the SQL Editor.
4. Create the `public.users` table using the SQL provided in the Database Design section.
5. Verify that the table exists.

### Step 4: Start the Backend

Inside the `backend` folder, run:

```bash
npm run dev
```

Expected output:

```text
NEXORA Backend Server Started
Server running on port 5000
```

The backend is now available at:

```text
http://localhost:5000
```

### Step 5: Configure the Frontend

Open a second terminal.

Navigate to the frontend folder:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Make sure the frontend API requests point to the correct backend URL.

For local development, use:

```text
http://localhost:5000
```

For production, configure the frontend to use the deployed Render backend URL.

### Step 6: Start the Frontend

Run:

```bash
npm run dev
```

Vite will display the local development URL, normally:

```text
http://localhost:5173
```

Open this address in your browser.

🎉 **NEXORA is ready to use!**

---

## ⚙️ Environment Configuration

The backend uses environment variables to keep sensitive configuration outside the source code.

### Backend `.env`

```env
DATABASE_URL=your_supabase_database_connection_string
PORT=5000
```

| Variable     | Purpose                               |
| ------------ | ------------------------------------- |
| DATABASE_URL | Supabase PostgreSQL connection string |
| PORT         | Backend server port                   |

### Security Guidelines

- Never commit `.env` files.
- Never publish database passwords.
- Do not expose database credentials in frontend code.
- Use hosting-provider environment settings for deployed secrets.
- If a credential is accidentally exposed, rotate it immediately.

---

## ☁️ Deployment

NEXORA uses separate hosting platforms for its frontend, backend and database.

### Frontend — Vercel

The React frontend is deployed using Vercel.

**Live Application:**

[https://nexora-ten-self.vercel.app/](https://nexora-ten-self.vercel.app/)

Deployment platform:

[https://vercel.com/](https://vercel.com/)

### Backend — Render

The Express backend is deployed using Render.

Deployment platform:

[https://render.com/](https://render.com/)

Recommended backend configuration:

| Setting        | Value         |
| -------------- | ------------- |
| Runtime        | Node.js       |
| Root Directory | `backend`     |
| Build Command  | `npm install` |
| Start Command  | `npm start`   |

Configure the following environment variables in Render:

```env
DATABASE_URL=your_supabase_database_connection_string
```

Render provides the `PORT` environment variable for the deployed service.

### Database — Supabase

The PostgreSQL database is hosted on Supabase.

Dashboard:

[https://supabase.com/dashboard](https://supabase.com/dashboard)

### Production Configuration Checklist

- [ ] Backend is deployed successfully on Render.
- [ ] Supabase connection works from the deployed backend.
- [ ] Frontend uses the deployed backend URL.
- [ ] Backend CORS allows the production frontend origin.
- [ ] Render environment variables are configured.
- [ ] Registration and login work on the live application.
- [ ] Dashboard and logout work on the live application.

**Deployment note:** Render's free instances may spin down after inactivity. The first request after a period of inactivity can take longer while the service starts.

---

## 🔒 Security

NEXORA includes basic security practices suitable for an academic authentication project.

### Implemented

- Password hashing using bcryptjs.
- Parameterized PostgreSQL queries to help prevent SQL injection.
- Email uniqueness enforced by the database.
- Server-side input validation.
- Environment variables for database credentials.
- CORS configuration for approved frontend origins.
- Session storage for the current frontend user session.

### Current Project Limitations

This project is an academic demonstration, not a production-ready identity platform.

- The frontend stores user information in `sessionStorage`.
- Dashboard access is guarded by a frontend session check.
- There is currently no server-issued JWT or server-managed authentication session.
- A frontend route guard alone does not provide secure server-side authorization.
- Password reset and email verification are not implemented.

For production use, implement server-verified sessions or signed tokens, secure cookies, rate limiting, stronger authentication controls and server-side authorization.

---

## 🔮 Future Enhancements

Potential improvements for future versions include:

- Email verification.
- Forgot password and password reset.
- JWT-based authentication.
- Secure HTTP-only cookie sessions.
- User profile management.
- Role-based access control.
- Login attempt rate limiting.
- Two-factor authentication.
- Automated backend and frontend testing.
- Improved authentication monitoring.

---

## 📚 Useful Resources

Official documentation and learning resources used for the project:

| Resource                 | Link                                                                             |
| ------------------------ | -------------------------------------------------------------------------------- |
| React Documentation      | [https://react.dev/](https://react.dev/)                                         |
| Vite Documentation       | [https://vite.dev/](https://vite.dev/)                                           |
| Node.js Documentation    | [https://nodejs.org/docs/](https://nodejs.org/docs/)                             |
| Express Documentation    | [https://expressjs.com/](https://expressjs.com/)                                 |
| PostgreSQL Documentation | [https://www.postgresql.org/docs/](https://www.postgresql.org/docs/)             |
| Supabase Documentation   | [https://supabase.com/docs](https://supabase.com/docs)                           |
| Axios Documentation      | [https://axios-http.com/docs/intro](https://axios-http.com/docs/intro)           |
| React Router             | [https://reactrouter.com/](https://reactrouter.com/)                             |
| bcryptjs                 | [https://www.npmjs.com/package/bcryptjs](https://www.npmjs.com/package/bcryptjs) |
| Lucide Icons             | [https://lucide.dev/](https://lucide.dev/)                                       |
| Git Documentation        | [https://git-scm.com/doc](https://git-scm.com/doc)                               |
| GitHub Documentation     | [https://docs.github.com/](https://docs.github.com/)                             |
| Vercel Documentation     | [https://vercel.com/docs](https://vercel.com/docs)                               |
| Render Documentation     | [https://render.com/docs](https://render.com/docs)                               |

---

## 👨‍💻 Author

**Thamizh Selvan C**

Computer Science and Engineering Student

- GitHub: [https://github.com/Thamizh-25](https://github.com/Thamizh-25)
- Project Repository: [https://github.com/Thamizh-25/NEXORA](https://github.com/Thamizh-25/NEXORA)

---

## ⭐ Acknowledgement

NEXORA was developed as a full-stack academic project to gain practical experience in frontend development, backend API integration, database management, authentication and cloud deployment.

The project demonstrates the integration of modern web technologies to build a functional and responsive authentication platform.

\<p align="center">   \<strong>⚡ NEXORA — Think Beyond. Move Forward.\</strong> \</p>
