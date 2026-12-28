// Server and routes written with help from AI (Claude). Add this to your references.
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Habit = require("./Habit");

const app = express();
app.use(cors());
app.use(express.json());

// error handling added
app.get("/api/habits", async (req, res) => {
  try {
    res.json(await Habit.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/habits", async (req, res) => {
  try {
    res.status(201).json(await Habit.create(req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put("/api/habits/:id", async (req, res) => {
  try {
    const habit = await Habit.findByIdAndUpdate(req.params.id, req.body,
      { returnDocument: "after", runValidators: true });
    if (!habit) return res.status(404).json({ error: "Habit not found" });
    res.json(habit);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/api/habits/:id", async (req, res) => {
  try {
    const habit = await Habit.findByIdAndDelete(req.params.id);
    if (!habit) return res.status(404).json({ error: "Habit not found" });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(5000, () => console.log("Connected, running on port 5000")))
  .catch(err => console.error(err));