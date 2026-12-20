# Workout Buddy

A full-stack workout tracker built with the MERN stack. Users can create an account, sign in and maintain a personal history of workout sessions.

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

Create `backend/.env` using the variable names expected by the backend:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
SECRET=your_jwt_secret
```

Then install and start:

```bash
cd backend
npm install
npm run dev
```

### 3. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local URL in the terminal.

## API overview

The workout resource supports create, list, retrieve, update and delete operations. Check `backend/routes/workout.js` for the exact route definitions and authentication requirements.

## Security

Keep database credentials and signing secrets in local environment files. Never commit real credentials or expose server-only secrets in the frontend.

---

Built by Shreesh Pandey.
