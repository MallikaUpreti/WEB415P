const express = require("express");
const router = express.Router();

let tasks = [
  {
    id: 1,
    title: "Learn JavaScript",
    description: "Practice variables, functions, and arrays",
    completed: false
  },
  {
    id: 2,
    title: "Study Express.js",
    description: "Understand routes and REST APIs",
    completed: false
  }
];

let nextId = 3;

// GET /api/tasks - get all tasks
router.get("/", (req, res) => {
  res.json(tasks);
});

// GET /api/tasks/:id - get one task
router.get("/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.json(task);
});

// POST /api/tasks - create a task
router.post("/", (req, res) => {
  const { title, description } = req.body;
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ message: "A task title is required" });
  }
  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: typeof description === "string" ? description.trim() : "",
    completed: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT /api/tasks/:id - update a task
router.put("/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { title, description, completed } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ message: "Title must be a non-empty string" });
    }
    task.title = title.trim();
  }

  if (description !== undefined) {
    if (typeof description !== "string") {
      return res.status(400).json({ message: "Description must be a string" });
    }
    task.description = description.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({ message: "Completed must be true or false" });
    }
    task.completed = completed;
  }

  res.json(task);
});

// DELETE /api/tasks/:id - delete a task
router.delete("/:id", (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === Number(req.params.id));
  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];
  res.json({ message: "Task deleted successfully", task: deletedTask });
});

module.exports = router;