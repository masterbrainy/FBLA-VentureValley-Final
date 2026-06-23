const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/venturevalley", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const leaderboardSchema = new mongoose.Schema({
  name: String,
  score: Number,
  ethics: Number,
  date: { type: Date, default: Date.now }
});

const Leaderboard = mongoose.model("Leaderboard", leaderboardSchema);

// Submit score
app.post("/submit", async (req, res) => {
  const { name, score, ethics } = req.body;
  if (!name || score == null || ethics == null) {
    return res.status(400).json({ message: "Missing fields" });
  }
  const entry = new Leaderboard({ name, score, ethics });
  await entry.save();
  res.json({ message: "Score submitted!" });
});

// Get leaderboard
app.get("/top", async (req, res) => {
  const topScores = await Leaderboard.find()
    .sort({ score: -1 })
    .limit(10);
  res.json(topScores);
});

app.listen(3001, () => console.log("Server running on http://localhost:3001"));
