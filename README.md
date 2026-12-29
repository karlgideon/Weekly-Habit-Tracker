# Weekly-Habit-Tracker
This web app helps you track your weekly habits by adding them and ticking off the days you complete them.

## Built with
MongoDB, Express, React, Node.js

## How to run it

You need [Node.js](https://nodejs.org) (LTS) and a MongoDB Atlas connection string.

1. Clone the repository and open the folder.
2. Create a file called `.env` inside `server` with this line, using your own details:
```
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-address>/habittracker
```
3. Start the server:
```
cd server
npm install
node index.js
```
4. In a second terminal, from the main folder, start the client:
```
cd client
npm install
npm run dev
```
5. Open the link shown, usually http://localhost:5173.

## API routes

The server runs at http://localhost:5000.

| Method | Route | What it does |
|---|---|---|
| GET | /api/habits | Returns all habits |
| POST | /api/habits | Adds a habit (`name` required, up to 50 characters) |
| PUT | /api/habits/:id | Updates a habit, such as ticking a day |
| DELETE | /api/habits/:id | Deletes a habit |

## Team Roles

Karl Ladao - Back-end developer
Emmanuel Apolonio - Front end coder
Kristian Flora - Front end coder
Maher Nabil Al-Hamid - Front end designer
Marc Kayll Gomez Dela Paz - Front end coder
Kian Van Paulo Garcia Saballa - Front end designer

