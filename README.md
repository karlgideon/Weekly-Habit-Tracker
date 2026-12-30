# Weekly Habit Tracker

A web app for tracking weekly habits by adding tasks and ticking off the days you complete them.

## Features
- Google sign-in, with separate tasks for each user
- Add, edit, tick and delete tasks, with optional notes
- Dashboard with progress and streaks
- Calendar, settings and account pop-up

## Built with
MongoDB, Express, React (Vite), Node.js, Google Identity Services

## How to run it

You need Node.js (LTS), a MongoDB Atlas connection string and a Google OAuth Client ID.

Create `server/.env`:
```
MONGO_URI=your-mongodb-connection-string
GOOGLE_CLIENT_ID=your-google-client-id
```

Create `client/.env`:
```
VITE_GOOGLE_CLIENT_ID=your-google-client-id
```

Start the server:
```
cd server
npm install
node index.js
```

In a second terminal, from the main folder:
```
cd client
npm install
npm run dev
```

Open http://localhost:5173. Sign-in is in testing mode, so your Gmail must be added as a test user in Google Cloud.

## API routes

The server runs at http://localhost:5000. All routes need a Google sign-in token, and users can only access their own tasks.

| Method | Route | What it does |
|---|---|---|
| GET | /api/habits | Returns your tasks |
| POST | /api/habits | Adds a task (name up to 50 characters) |
| PUT | /api/habits/:id | Edits or ticks a task |
| DELETE | /api/habits/:id | Deletes a task |

## Team roles

|Karl Gideon Almonte Ladao | Back-end developer | 
|Emmanuel Apolonio | Front-end coder |
|Kristian Flora | Front-end coder |
|Marc Kayll Gomez Dela Paz | Front-end coder |
|Maher Nabil Al-Hamid | Front-end designer |
|Kian Van Paulo Garcia Saballa | Front-end designer
