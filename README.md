<div align="center">

# Workout Buddy

**A simple, personal space to track workouts and build consistency.**

<img src="https://img.shields.io/badge/MERN-111827?style=flat-square&labelColor=1f2937" alt="MERN"/> <img src="https://img.shields.io/badge/React-111827?style=flat-square&labelColor=1f2937" alt="React"/> <img src="https://img.shields.io/badge/Express-111827?style=flat-square&labelColor=1f2937" alt="Express"/> <img src="https://img.shields.io/badge/MongoDB-111827?style=flat-square&labelColor=1f2937" alt="MongoDB"/>

</div>

---

## Features

- User registration and login
- JWT-based authentication and protected API routes
- Create and view workout entries
- Update and delete workout records
- MongoDB persistence
- Responsive React interface

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Tailwind CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |

## Project structure

```text
Personal-Gym-Buddy-Tracker/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
└── frontend/
    └── src/
        ├── components/
        ├── context/
        ├── hooks/
        └── pages/
```

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/shreesh0907/Personal-Gym-Buddy-Tracker.git
cd Personal-Gym-Buddy-Tracker
```

### 2. Backend

Copy `backend/.env.example` to `backend/.env` and configure the values:

```env
PORT=2041
MONGO_URI=mongodb://127.0.0.1:27017/workout_buddy
SECRET=replace_with_a_long_random_jwt_secret
CORS_ORIGINS=http://localhost:5173
```

The API defaults to port `2041`, which matches the Vite development proxy. The server waits for MongoDB to connect and exits with an error if the database or JWT secret is not configured.

Then install and start:

```bash
cd backend
npm ci
npm run dev
```

### 3. Frontend

In a second terminal:

```bash
cd frontend
npm ci
npm run dev
```

Vite prints the local URL in the terminal. The development server proxies `/api` requests to `http://localhost:2041`. For a separately hosted frontend, set `VITE_API_URL` to the backend origin and configure `CORS_ORIGINS` on the backend to include the deployed frontend origin.

## API overview

The workout resource supports create, list, retrieve, update and delete operations. Check `backend/routes/workout.js` for the exact route definitions and authentication requirements.

## Security

Keep database credentials and signing secrets in local environment files. Never commit real credentials or expose server-only secrets in the frontend.

---

Built by Shreesh Pandey.

