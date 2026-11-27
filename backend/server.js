const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const jobRoutes = require("./routes/job.routes");
const authRoutes = require("./routes/auth.routes");
const businessRoutes = require("./routes/business.routes");
const Job = require("./models/Job.model");
const crypto = require("crypto");

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Routes
app.get("/", (req, res) => {
  res.send("🚀 TrackZone Backend is Running Successfully!");
});

app.get("/api/public/tracking/:token", async (req, res) => {
  try {
    const job = await Job.findOne({ trackingToken: req.params.token }).select("trackingToken clientName contactPerson device town county status priority scheduledAt estimatedArrivalAt technicianLocation timeline customerRating completionEvidence");
    if (!job) return res.status(404).json({ message: "Tracking link is invalid" });
    res.json(job);
  } catch (error) { res.status(500).json({ message: error.message }); }
});
app.post("/api/public/tracking/:token/rating", async (req, res) => {
  try {
    const { score, comment } = req.body;
    if (!Number.isInteger(score) || score < 1 || score > 5) return res.status(400).json({ message: "Rating must be between 1 and 5" });
    const job = await Job.findOneAndUpdate({ trackingToken: req.params.token }, { customerRating: { score, comment, ratedAt: new Date() } }, { new: true });
    if (!job) return res.status(404).json({ message: "Tracking link is invalid" });
    res.json(job.customerRating);
  } catch (error) { res.status(500).json({ message: error.message }); }
});
app.use("/api/jobs", jobRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/business", businessRoutes);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});