require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { OAuth2Client } = require("google-auth-library");
const Habit = require("./Habit");

const app = express();
app.use(cors());
app.use(express.json());
const google = new OAuth2Client();

// check the Google token before any habit route
app.use("/api/habits", async (req, res, next) => {
  try {
    const idToken = (req.headers.authorization || "").replace("Bearer ", "");
    const ticket = await google.verifyIdToken({ idToken, audience: process.env.GOOGLE_CLIENT_ID });
    req.userId = ticket.getPayload().sub;
    next();
  } catch {
    res.status(401).json({ error: "Please sign in again" });
  }
});

app.get("/api/habits", async (req, res) => {
  try {
    res.json(await Habit.find({ owner: req.userId }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/habits", async (req, res) => {
  try {
    res.status(201).json(await Habit.create({ ...req.body, owner: req.userId }));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/api/habits/:id", async (req, res) => {
  try {
    const { owner, ...changes } = req.body; // owner can't be changed
    const habit = await Habit.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId }, changes,
      { returnDocument: "after", runValidators: true });
    if (!habit) return res.status(404).json({ error: "Habit not found" });
    res.json(habit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/api/habits/:id", async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({ _id: req.params.id, owner: req.userId });
    if (!habit) return res.status(404).json({ error: "Habit not found" });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(5000, () => console.log("Connected, running on port 5000")))
  .catch(err => console.error(err));