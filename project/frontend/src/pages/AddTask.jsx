
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTask } from "../services/api";

function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    // Validate task title
    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    if (title.trim().length > 100) {
      setError("Task title cannot exceed 100 characters.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await createTask({
        title: title.trim(),
        description: description.trim()
      });

      navigate("/tasks");
    } catch (err) {
      setError(err.message || "Failed to create task. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dashboard">
      <h1>Add New Task</h1>
      <p>Create a new study task.</p>

      <form onSubmit={handleSubmit} className="task-form">
        <div>
          <label htmlFor="task-title">Task Title</label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              setError("");
            }}
            placeholder="Enter task title"
            maxLength={100}
            required
          />
          <small>{title.length}/100 characters</small>
        </div>

        <div>
          <label htmlFor="task-description">Description</label>
          <textarea
            id="task-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Enter task description"
            rows="5"
          />
        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add Task"}
        </button>
      </form>
    </div>
  );
}

export default AddTask;
