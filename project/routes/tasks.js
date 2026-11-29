
const express = require("express");
const router = express.Router();

// Import Task model
const Task = require("../models/Task");

// GET /api/tasks - Get all tasks
router.get("/", async (req, res, next) => {
  try {
    const tasks = await Task.find();

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

// GET /api/tasks/:id - Get a single task
router.get("/:id", async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// POST /api/tasks - Create a new task
router.post("/", async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "A task title is required"
      });
    }

    const newTask = await Task.create({
      title: title.trim(),
      description: typeof description === "string"
        ? description.trim()
        : ""
    });

    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
});

// PUT /api/tasks/:id - Update a task
router.put("/:id", async (req, res, next) => {
  try {
    const { title, description, completed } = req.body;

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "At least one field is required to update a task"
      });
    }

    if (title !== undefined &&
        (typeof title !== "string" || !title.trim())) {
      return res.status(400).json({
        message: "Title must be a non-empty string"
      });
    }

    if (description !== undefined &&
        typeof description !== "string") {
      return res.status(400).json({
        message: "Description must be a string"
      });
    }

    if (completed !== undefined &&
        typeof completed !== "boolean") {
      return res.status(400).json({
        message: "Completed must be true or false"
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        ...(title !== undefined && { title: title.trim() }),
        ...(description !== undefined && {
          description: description.trim()
        }),
        ...(completed !== undefined && { completed })
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/tasks/:id - Delete a task
router.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
      task
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
