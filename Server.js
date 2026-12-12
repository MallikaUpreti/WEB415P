
require("dotenv").config();

const express = require("express");

// Import database connection
const connectDB = require("./config/db");

// Import route files
const tasksRouter = require("./project/project-backend/routes/tasks");
const contactsRouter = require("./project/project-backend/routes/contacts");

// Import error handling middleware
const errorHandler = require("./project/project-backend/middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for React frontend
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173");

  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );

  res.header(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// Middleware to parse JSON
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Student Planner API is running"
  });
});

// API routes
app.use("/api/tasks", tasksRouter);
app.use("/api/contacts", contactsRouter);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Centralized error handling
app.use(errorHandler);

// Connect database before starting server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
