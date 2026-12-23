# ⚡ NEXORA — Think Beyond. Move Forward.

### A Modern Full-Stack Authentication Platform

A modern, responsive and user-friendly authentication application built using **React, Node.js, Express.js and Supabase PostgreSQL**.

🌐 **[Live Application](https://nexora-ten-self.vercel.app/)** · 💻 **[GitHub Repository](https://github.com/Thamizh-25/NEXORA)**

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Project Objectives](#-project-objectives)
3. [Live Application](#-live-application)
4. [Features](#-features)
5. [Screenshots](#-screenshots)
6. [Technology Stack](#-technology-stack)
7. [System Architecture](#-system-architecture)
8. [Project Structure](#-project-structure)
9. [Database Design](#-database-design)
10. [API Documentation](#-api-documentation)
11. [Application Workflow](#-application-workflow)
12. [Installation and Setup](#-installation-and-setup)
13. [Environment Configuration](#-environment-configuration)
14. [Running the Application](#-running-the-application)
15. [Deployment](#-deployment)
16. [Security](#-security)
17. [Testing](#-testing)
18. [Future Enhancements](#-future-enhancements)
19. [Useful Resources](#-useful-resources)
20. [Author](#-author)

---

## 🚀 Project Overview

**NEXORA** is a full-stack web application that provides a modern account registration and login experience.

The application allows users to:

- Create a new account using their name, email address and password.
- Sign in using their registered credentials.
- Receive validation messages for incorrect or incomplete inputs.
- Access a personalized dashboard after successful authentication.
- View their account information.
- Log out of their current session.

The frontend is developed using React and Vite, while the backend is powered by Node.js and Express.js. Supabase PostgreSQL provides cloud database functionality, and bcryptjs is used to hash passwords before they are stored.

The application features a premium dark interface with neon green and red accents, responsive layouts and interactive UI components.

### 🎯 Project Objective

The primary objective is to develop a complete authentication application that demonstrates practical knowledge of:

- Frontend development using React.
- Backend development using Node.js and Express.js.
- REST API development and integration.
- Form handling and client-side validation.
- User registration and login.
- Password hashing and verification.
- PostgreSQL database connectivity.
- Frontend and backend deployment.

---

## 🎯 Project Objectives

The project was developed to achieve the following objectives:

1. Design an attractive and responsive authentication interface.
2. Implement user registration with appropriate validation.
3. Develop a backend using Express.js.
4. Connect the frontend and backend using Axios.
5. Store user information in a PostgreSQL database.
6. Protect stored passwords using bcryptjs.
7. Implement login authentication.
8. Redirect authenticated users to a dashboard.
9. Provide logout functionality.
10. Deploy the application using cloud hosting platforms.

---

## 🌐 Live Application

| Component | Link |
|---|---|
| Live Frontend | [NEXORA Web Application](https://nexora-ten-self.vercel.app/) |
| GitHub Repository | [NEXORA Source Code](https://github.com/Thamizh-25/NEXORA) |
| Frontend Hosting | [Vercel](https://vercel.com/) |
| Backend Hosting | [Render](https://render.com/) |
| Database Hosting | [Supabase](https://supabase.com/) |

**Note:** The public Render backend URL can be added here once confirmed. The frontend must be configured to use that deployed backend URL for production API requests.

---

## ✨ Features

### 🔐 1. User Registration

- Create an account using full name, email and password.
- Confirm password before submitting registration.
- Validate all required fields.
- Check email address format.
- Enforce a minimum password length of six characters.
- Prevent duplicate email registrations.
- Store passwords as bcrypt hashes.

### 🔑 2. User Login

- Sign in using registered email and password.
- Validate user credentials on the backend.
- Compare entered passwords with stored password hashes.
- Display meaningful success and error messages.
- Navigate to the dashboard after successful login.

### ✅ 3. Form Validation

The application includes validation for:

- Empty input fields.
- Invalid email addresses.
- Passwords shorter than six characters.
- Password confirmation mismatches.
- Duplicate email addresses.
- Invalid login credentials.
- API and server errors.

### 🖥️ 4. Personalized Dashboard

After successful login, users are redirected to their dashboard.

Dashboard features include:

- Personalized welcome message.
- Display of the registered user's name.
- Display of the user's email address.
- Workspace information card.
- System status card.
- User profile section.
- Logout functionality.

### 🎨 5. Modern User Interface

- Premium dark-themed design.
- Neon green and red accent colors.
- Responsive page layout.
- Interactive sign-in and registration tabs.
- Password visibility toggle.
- Modern Lucide icons.
- Loading indicators.
- Success and error feedback.
- Clean typography and visual hierarchy.

### ☁️ 6. Cloud Integration

- Supabase PostgreSQL database.
- Vercel frontend hosting.
- Render backend hosting.
- GitHub source code management.

---

## 🖼️ Screenshots

The following screenshots can be added to document the application's interface.

Create a folder named `screenshots` in the project root and place your actual application screenshots inside it.

| Screenshot | Description |
|---|---|
| `login.png` | NEXORA sign-in interface |
| `register.png` | New account registration interface |
| `dashboard.png` | Personalized user dashboard |
| `mobile.png` | Responsive mobile interface |

### Login Interface

![NEXORA Login](screenshots/login.png)

### Registration Interface

![NEXORA Registration](screenshots/register.png)

### Dashboard

![NEXORA Dashboard](screenshots/dashboard.png)

*Replace these image paths with your actual screenshots. The images will appear after you upload the corresponding files to GitHub.*

---

## 🛠️ Technology Stack

### Frontend Technologies

| Technology | Purpose |
|---|---|
| React.js | Building reusable UI components |
| Vite | Frontend development and build tool |
| JavaScript | Application logic |
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| Axios | HTTP communication with backend APIs |
| React Router DOM | Page navigation and routing |
| Lucide React | Icons and visual elements |

### Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend server and REST API development |
| PostgreSQL | Relational database |
| Supabase | Hosted PostgreSQL database platform |
| pg | PostgreSQL connectivity |
| bcryptjs | Password hashing and verification |
| CORS | Cross-origin request handling |
| dotenv | Environment variable management |
| Nodemon | Automatic backend restart during development |

### Development and Deployment Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Code editor |
| Git | Version control |
| GitHub | Source code repository |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| Supabase Dashboard | Database management |

---

## 🏗️ System Architecture

NEXORA follows a client-server architecture in which the React frontend communicates with the Express backend through REST API requests.

```text
                  ┌──────────────────────┐
                  │         USER         │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │    REACT FRONTEND    │
                  │                      │
                  │   Login Interface    │
                  │ Registration Form    │
                  │   Form Validation    │
                  │      Dashboard       │
                  └──────────┬───────────┘
                             │
                       Axios Requests
                             │
                             ▼
                  ┌──────────────────────┐
                  │   EXPRESS BACKEND    │
                  │                      │
                  │   POST /api/register │
                  │    POST /api/login   │
                  │                      │
                  │   Input Validation  │
                  │  Password Hashing   │
                  │ Authentication Logic│
                  └──────────┬───────────┘
                             │
                       Database Queries
                             │
                             ▼
                  ┌──────────────────────┐
                  │ SUPABASE POSTGRESQL  │
                  │                      │
                  │     User Records     │
                  │                      │
                  │         ID           │
                  │        Name          │
                  │        Email         │
                  │   Hashed Password    │
                  └──────────────────────┘
```

### Architecture Explanation

1. The user interacts with the NEXORA React frontend.
2. The frontend validates the registration or login form.
3. Axios sends the user's information to the backend.
4. Express receives and processes the API request.
5. The backend validates the supplied information.
6. The backend communicates with the Supabase PostgreSQL database.
7. During registration, bcryptjs hashes the password before storage.
8. During login, bcryptjs verifies the entered password against the stored hash.
9. The backend returns a JSON response.
10. The frontend displays the result and navigates to the dashboard after successful login.

---

## 📂 Project Structure

The project is organized into separate frontend and backend directories.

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
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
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

### Folder and File Responsibilities

**Backend**

- `server.js` — Express server, database connectivity and authentication API routes.
- `.env` — Private database connection details and environment configuration.
- `package.json` — Backend dependencies and scripts.

**Frontend**

- `Login.jsx` — Registration and login component.
- `LoginPage.jsx` — Main authentication page.
- `Dashboard.jsx` — Dashboard displayed after successful login.
- `App.jsx` — Application routes and navigation.
- `App.css` — Main application styling.
- `index.css` — Global styles and typography.
- `main.jsx` — React application entry point.

**Root Directory**

- `.gitignore` — Excludes dependencies and sensitive files from Git.
- `README.md` — Project documentation.

---

## 🗄️ Database Design

NEXORA uses **Supabase PostgreSQL** as its cloud-hosted relational database.

The database stores registered user information and supports account registration and login operations.

### User Information

| Field | Description |
|---|---|
| ID | Unique user identifier |
| Name | Registered user's full name |
| Email | User's registered email address |
| Password | Bcrypt-hashed password |

### Database Operations

**Registration**

1. Receive registration details.
2. Validate the supplied information.
3. Check whether the email address is already registered.
4. Hash the password using bcryptjs.
5. Store the user information in PostgreSQL.
6. Return a registration success response.

**Login**

1. Receive the registered email and password.
2. Retrieve the matching user record.
3. Compare the entered password with the stored password hash.
4. Return an authentication response.
5. Allow the frontend to navigate to the dashboard after successful login.

**Important:** The exact table schema and SQL statements should match the implementation in `backend/server.js` and the existing Supabase database.

---

## 🔌 API Documentation

The backend provides REST API endpoints for registration and login.

### Local API Base URL

```text
http://localhost:5000
```

### 1. Home Route

**Method:** `GET`

**Endpoint:**

```text
/
```

Checks whether the backend server is running.

Example response:

```json
{
  "message": "Welcome to NEXORA API!",
  "status": "Server is running"
}
```

### 2. User Registration

**Method:** `POST`

**Endpoint:**

```text
/api/register
```

Creates a new user account.

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Successful Response:**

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

**Possible HTTP Status Codes:**

| Status Code | Description |
|---|---|
| 201 | Account created successfully |
| 400 | Missing or invalid input |
| 409 | Email already registered |
| 500 | Internal server error |

### 3. User Login

**Method:** `POST`

**Endpoint:**

```text
/api/login
```

Authenticates an existing user.

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Successful Response:**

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

**Possible HTTP Status Codes:**

| Status Code | Description |
|---|---|
| 200 | Login successful |
| 400 | Missing email or password |
| 401 | Invalid login credentials |
| 500 | Internal server error |

---

## 🔄 Application Workflow

### User Registration Workflow

```text
        Open NEXORA
             │
             ▼
     Select Create Account
             │
             ▼
    Enter Name, Email and
          Password
             │
             ▼
      Frontend Validation
             │
       ┌─────┴─────┐
       │           │
     Invalid     Valid
       │           │
       ▼           ▼
 Show Error    Send API Request
                   │
                   ▼
             Express Backend
                   │
                   ▼
             Check Existing
                Account
                   │
              ┌────┴────┐
              │         │
           Exists    New User
              │         │
              ▼         ▼
          Show Error  Hash Password
                        │
                        ▼
                   Save User
                        │
                        ▼
                 Registration
                   Successful
                        │
                        ▼
                  Return to Login
```

### User Login Workflow

```text
        Open NEXORA
             │
             ▼
       Select Sign In
             │
             ▼
      Enter Email and
          Password
             │
             ▼
      Frontend Validation
             │
             ▼
       Send Login Request
             │
             ▼
       Express Backend
             │
             ▼
       Retrieve User
             │
             ▼
       Verify Password
             │
        ┌────┴────┐
        │         │
      Invalid   Valid
        │         │
        ▼         ▼
    Show Error  Return Success
                  Response
                     │
                     ▼
                Store User
                Information
                     │
                     ▼
               Open Dashboard
                     │
                     ▼
                  Logout
```

---

## 💻 Installation and Setup

Follow the instructions below to run NEXORA locally.

### Prerequisites

Install the following software:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)
- [Supabase Account](https://supabase.com/)

### Step 1: Clone the Repository

Open a terminal and execute:

```bash
git clone https://github.com/Thamizh-25/NEXORA.git
```

Navigate to the project directory:

```bash
cd NEXORA
```

### Step 2: Install Backend Dependencies

Navigate to the backend directory:

```bash
cd backend
```

Install the required packages:

```bash
npm install
```

### Step 3: Configure Supabase

1. Open the [Supabase Dashboard](https://supabase.com/dashboard).
2. Open the NEXORA project.
3. Navigate to the database connection settings.
4. Obtain the PostgreSQL connection details.
5. Configure the database connection in the backend environment file.

### Step 4: Configure Backend Environment Variables

Create a `.env` file inside the `backend` directory.

Add the required configuration:

```env
DATABASE_URL=your_supabase_postgresql_connection_string
PORT=5000
```

Replace the example database connection string with your actual Supabase PostgreSQL connection string.

**Never upload your `.env` file or database password to GitHub.**

### Step 5: Start the Backend

From the backend directory, execute:

```bash
npm run dev
```

The backend should start on:

```text
http://localhost:5000
```

### Step 6: Install Frontend Dependencies

Open another terminal at the project root.

Navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

### Step 7: Configure the Frontend API URL

Make sure the Axios requests in the frontend point to the correct backend address.

For local development:

```text
http://localhost:5000
```

For the deployed application, use the public Render backend URL.

### Step 8: Start the Frontend

From the frontend directory, execute:

```bash
npm run dev
```

Vite will provide a local development URL, normally:

```text
http://localhost:5173
```

Open the URL in your browser.

🎉 **NEXORA is now running locally!**

---

## ⚙️ Environment Configuration

The backend uses environment variables to manage configuration and sensitive information.

### Backend Environment File

File location:

```text
backend/.env
```

Example:

```env
DATABASE_URL=your_supabase_postgresql_connection_string
PORT=5000
```

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Supabase PostgreSQL connection string |
| `PORT` | Backend server port |

### Important Configuration Guidelines

- Keep `.env` files private.
- Never commit database passwords.
- Do not expose database credentials in frontend code.
- Configure production secrets through the hosting provider.
- Rotate credentials immediately if they are accidentally exposed.

---

## ☁️ Deployment

NEXORA uses separate cloud platforms for its frontend, backend and database.

### 1. Frontend Deployment — Vercel

The React frontend is hosted on Vercel.

**Live Application:**

[https://nexora-ten-self.vercel.app/](https://nexora-ten-self.vercel.app/)

**Platform:**

[https://vercel.com/](https://vercel.com/)

### 2. Backend Deployment — Render

The Node.js and Express backend is deployed using Render.

**Platform:**

[https://render.com/](https://render.com/)

Recommended Render configuration:

| Setting | Value |
|---|---|
| Runtime | Node.js |
| Root Directory | `backend` |
| Build Command | `npm install` |
| Start Command | `npm start` |

Configure the required environment variables in the Render dashboard.

```env
DATABASE_URL=your_supabase_postgresql_connection_string
```

Render provides the `PORT` environment variable to the deployed service.

### 3. Database Hosting — Supabase

The PostgreSQL database is hosted on Supabase.

**Dashboard:**

[https://supabase.com/dashboard](https://supabase.com/dashboard)

Supabase provides database management and PostgreSQL connectivity for the backend.

### Production Deployment Checklist

- [ ] Frontend deployed successfully on Vercel.
- [ ] Backend deployed successfully on Render.
- [ ] Supabase database connection configured.
- [ ] Production environment variables added.
- [ ] Frontend configured with the deployed backend URL.
- [ ] Backend CORS configured to allow the production frontend.
- [ ] Account registration tested on the live application.
- [ ] Login tested on the live application.
- [ ] Dashboard navigation tested.
- [ ] Logout functionality tested.

**Deployment note:** Render free instances may spin down after inactivity. The first request after a period of inactivity can take longer while the service starts.

---

## 🔒 Security

NEXORA implements basic security practices appropriate for an academic authentication project.

### Security Measures

- **Password Hashing:** Passwords are hashed using bcryptjs before storage.
- **Input Validation:** The application validates user input before processing requests.
- **Duplicate Account Prevention:** Existing email addresses are checked during registration.
- **Environment Variables:** Database credentials are stored outside the source code.
- **CORS Configuration:** Cross-origin requests are controlled through backend configuration.
- **Session Storage:** The frontend stores returned user information for the current browser session.

### Current Limitations

NEXORA is an academic demonstration and is not intended to be a production-ready identity management system.

- The frontend uses `sessionStorage` to retain user information.
- Dashboard access uses a frontend route check.
- There is currently no server-issued JWT or server-managed authentication session.
- A frontend route guard alone does not provide server-side authorization.
- Password reset and email verification are not implemented.

For production use, additional controls such as server-verified sessions, secure HTTP-only cookies, rate limiting and server-side authorization should be implemented.

---

## 🧪 Testing

The following functional tests can be used to verify the application.

| Test Case | Expected Result |
|---|---|
| Register with valid details | Account created successfully |
| Register with an existing email | Duplicate email error |
| Submit empty registration fields | Validation error |
| Enter an invalid email | Email validation error |
| Enter a password shorter than six characters | Password validation error |
| Enter mismatched passwords | Password confirmation error |
| Login with valid credentials | Dashboard opens |
| Login with an incorrect password | Authentication error |
| Login with an unregistered email | Account not found error |
| Refresh the dashboard during an active session | Dashboard remains accessible |
| Click Logout | User returns to login page |

---

## 🔮 Future Enhancements

The following features can be considered for future versions:

- Email verification.
- Forgot password and password reset.
- JWT-based authentication.
- Secure HTTP-only cookie sessions.
- User profile management.
- Role-based access control.
- Login attempt rate limiting.
- Two-factor authentication.
- Automated frontend and backend testing.
- Improved authentication monitoring.

---

## 📚 Useful Resources

The following official documentation and resources are useful for understanding the technologies used in NEXORA.

| Resource | Link |
|---|---|
| React | [react.dev](https://react.dev/) |
| Vite | [vite.dev](https://vite.dev/) |
| JavaScript | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript) |
| Node.js | [nodejs.org](https://nodejs.org/) |
| Express.js | [expressjs.com](https://expressjs.com/) |
| PostgreSQL | [postgresql.org](https://www.postgresql.org/) |
| Supabase | [supabase.com/docs](https://supabase.com/docs) |
| Axios | [axios-http.com](https://axios-http.com/docs/intro) |
| React Router | [reactrouter.com](https://reactrouter.com/) |
| bcryptjs | [npmjs.com/package/bcryptjs](https://www.npmjs.com/package/bcryptjs) |
| Lucide Icons | [lucide.dev](https://lucide.dev/) |
| Git | [git-scm.com](https://git-scm.com/) |
| GitHub | [docs.github.com](https://docs.github.com/) |
| Vercel | [vercel.com/docs](https://vercel.com/docs) |
| Render | [render.com/docs](https://render.com/docs) |

---

## 👨‍💻 Author

### Thamizh Selvan C

Computer Science and Engineering Student

**GitHub Profile:**  
[https://github.com/Thamizh-25](https://github.com/Thamizh-25)

**Project Repository:**  
[https://github.com/Thamizh-25/NEXORA](https://github.com/Thamizh-25/NEXORA)

---

## 🙌 Acknowledgement

NEXORA was developed as a full-stack academic project to gain practical experience in modern web development.

The project provided hands-on experience with React, Node.js, Express.js, REST API integration, PostgreSQL database management, authentication workflows and cloud deployment.

It demonstrates how different web technologies can work together to build a functional, responsive and user-friendly application.

---

<p align="center">

**⚡ NEXORA — Think Beyond. Move Forward.**

*Built with passion. Designed for a smarter digital experience.*

</p>
