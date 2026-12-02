require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const app = express();
app.disable("x-powered-by");
const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
app.use(cors(allowedOrigins.length
  ? { origin: allowedOrigins }
  : undefined));
app.use(express.json({ limit: "1mb" }));
let mongoReady;
const ensureDatabase = async (req, res, next) => {
  if (!process.env.MONGO_URL) {
    return res.status(503).json({ message: "Database is not configured" });
  }
  try {
    mongoReady ||= mongoose.connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 5000 });
    await mongoReady;
    next();
  } catch (error) {
    mongoReady = undefined;
    console.error("MongoDB connection failed:", error.message);
    res.status(503).json({ message: "Database temporarily unavailable" });
  }
};
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api", ensureDatabase);
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/blogs", require("./routes/blogRoutes"));
app.use(express.static(path.join(__dirname, "../frontend")));
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) return res.status(400).json({ message: "Invalid JSON" });
  console.error(err);
  res.status(500).json({ message: "Server error" });
});
async function start() {
  if (!process.env.MONGO_URL || !process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error("Set MONGO_URL and a JWT_SECRET of at least 32 characters in .env");
  await mongoose.connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 5000 });
  console.log("MongoDB connected successfully");
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
}
if (require.main === module) {
  start().catch(err => { console.error("Startup failed:", err.message); process.exit(1); });
}

module.exports = app;
