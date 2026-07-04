# Task Manager Web Application

Internship Project submitted for **Naviotech Solution Pvt. Ltd.**

This project is a full-stack Task Manager application where users can register, login, create personal tasks, manage deadlines, update task status, and delete tasks.

---

# Requirements

Before running the project, make sure the following software is installed on your system.

## Required Software

- Node.js (LTS Version)
- MongoDB Atlas Account OR Local MongoDB
- Git (Optional)

Download Node.js:

https://nodejs.org

---

# Project Structure

```text
Task-Manager/

frontend/
    login.html
    register.html
    dashboard.html
    app.js
    style.css

backend/
    server.js
    .env
    config/
    controllers/
    middleware/
    models/
    routes/
```

---

# Installation Steps

## Step 1 : Extract Project

Download or clone the repository.

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

Or simply extract ZIP file.

---

## Step 2 : Open Backend Folder

Open terminal/command prompt.

Move to backend folder.

```bash
cd backend
```

Example:

```bash
cd Task-Manager/backend
```

---

## Step 3 : Install Dependencies

Run:

```bash
npm install
```

This will install all required packages.

Installed packages include:

- express
- mongoose
- cors
- dotenv
- bcryptjs
- jsonwebtoken

---

## Step 4 : Create Environment File

Inside backend folder create `.env`

```env
PORT=4000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Example:

```env
PORT=4000

MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager

JWT_SECRET=taskmanager_secret
```

---

## Step 5 : Start Backend Server

Run command:

```bash
node server.js
```

If successful:

```text
MongoDB Connected
Server running on 4000
```

---

## Step 6 : Run Frontend

Open frontend files in browser.

Start with:

```text
register.html
```

Then:

```text
login.html
dashboard.html
```

Recommended:

Use VS Code Live Server extension.

---

# Application Workflow

## Register

Create a new user account.

↓

## Login

Login using registered credentials.

↓

## Dashboard

User can manage personal tasks.

↓

## Create Task

Add title, description and deadline.

↓

## Update Task

Change task status (Pending / Completed).

↓

## Delete Task

Remove unnecessary task.

↓

## Overdue Task

Tasks with expired deadline remain marked overdue.

---

# API Configuration

Backend runs on:

```text
http://localhost:4000
```

Frontend API base URL:

```javascript
const API = "http://localhost:4000/api";
```

---

# Database Collections

Two collections are automatically created.

```text
users
tasks
```

---

# If Errors Occur

## MongoDB Connection Error

Check:

- Internet connection
- MongoDB Atlas credentials
- Network Access whitelist

---

## NPM Error

If npm command not found:

Install Node.js again.

---

## Port Error

If port 4000 busy:

Change port inside `.env`

Example:

```env
PORT=5000
```

---

# Features Included

- User Registration
- User Login Authentication
- JWT Authentication
- Create Task
- Delete Task
- Update Task Status
- Deadline Management
- Overdue Task Detection
- User Specific Tasks
- MongoDB Database Storage

---

# Developed By

Vedant Bhople
Email-vedantbhople8@gmail.com
github-https://github.com/Vedant-Bhople

Internship Project Submission

Naviotech Solution Pvt. Ltd.