# To-Do List Frontend

## Overview

This is the frontend of the To-Do List Application built using:

* React.js
* Vite
* Axios

The frontend communicates with the backend APIs and allows users to manage tasks dynamically.

---

## Features

* Add Tasks
* View Tasks
* Delete Tasks
* Mark Tasks as Complete
* Dynamic UI Updates
* API Integration
* Responsive Interface

---

## Technologies Used

* React.js
* Vite
* Axios
* JavaScript
* CSS

---

## Project Structure

```bash
frontend/
│
├── src/
│   ├── components/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── package.json
└── vite.config.js
```

---

## Installation

### Clone Repository

```bash
git clone your-frontend-github-link
```

### Install Dependencies

```bash
npm install
```

---

## Run Application

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

## API Configuration

The frontend connects to deployed backend APIs.

Example:

```javascript
baseURL: "https://todo-backend-bzkx.onrender.com/api/tasks"
```

---

## Deployment

Frontend deployed on Netlify.

Add your Netlify deployed URL here.

Example:

```bash
https://your-app.netlify.app
```

---

## Features Implemented

* Fetch Tasks
* Create Tasks
* Update Task Status
* Delete Tasks
* API Error Handling
* Dynamic Rendering

---

## Challenges Faced

### API Connection Errors

Initially frontend was connected to localhost APIs after deployment. Fixed by updating deployed backend URL.

### Netlify Deployment Issues

Configured correct build command and publish directory for Vite React application.

### State Synchronisation

Used React hooks (`useState` and `useEffect`) to keep UI synced with backend database.

---

## Author

Neel Patel
