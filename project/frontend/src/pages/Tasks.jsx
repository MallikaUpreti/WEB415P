
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getTasks,
  deleteTask,
  updateTaskStatus
} from "../services/api";
import TaskCard from "../components/TaskCard";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchTasks() {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteTask(id);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggleComplete(id, completed) {
    try {
      const updatedTask = await updateTaskStatus(id, completed);

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === id ? updatedTask : task
        )
      );
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="dashboard">
      <h1>My Study Tasks</h1>
      <p>Manage and track your study activities.</p>

      <Link to="/tasks/new" className="add-task-link">
        + Add New Task
      </Link>

      {loading && <p>Loading tasks...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && tasks.length === 0 && (
        <p>No tasks found. Add your first task!</p>
      )}

      {!loading && (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              id={task._id}
              title={task.title}
              description={task.description}
              completed={task.completed}
              dueDate={task.dueDate || "No due date"}
              onDelete={handleDelete}
              onToggleComplete={handleToggleComplete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Tasks;
