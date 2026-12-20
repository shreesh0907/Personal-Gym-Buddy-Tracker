const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const connectDB = require("./config/globaldbconnection");
const workoutRoutes = require("./routes/workout");
const userRoutes = require("./routes/user");

if (!process.env.SECRET) {
  throw new Error("SECRET must be configured before starting the API");
}

const app = express();
const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(null, false);
  },
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json({ limit: "1mb" }));

app.use("/api/workouts", workoutRoutes);
app.use("/api/user", userRoutes);

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.too.large") {
    return res.status(413).json({ error: "Request body is too large" });
  }
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ error: "Malformed JSON request body" });
  }
  console.error("Unhandled API error:", error);
  return res.status(500).json({ error: "Internal server error" });
});

const port = Number(process.env.PORT) || 2041;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Workout Buddy API is running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("Unable to start Workout Buddy API:", error);
    process.exit(1);
  });
