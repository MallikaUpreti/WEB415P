
const express = require("express");

// Import route files
const tasksRouter = require("./project/routes/tasks");
const contactsRouter = require("./project/routes/contacts");

// Import error handling middleware
const errorHandler = require("./project/middleware/errorHandler");

const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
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

// Centralized error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
