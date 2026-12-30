// Written with help from AI (Claude)
const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 50 },
  owner: { type: String, required: true },
  note: { type: String, default: "" },
  days: { type: [{ type: Number, min: 0, max: 6 }], default: [0, 1, 2, 3, 4, 5, 6] }, // 0 = Sunday
  completed: { type: [String], default: [] }                // "2026-12-28"
}, { timestamps: true });

module.exports = mongoose.model("Habit", habitSchema);