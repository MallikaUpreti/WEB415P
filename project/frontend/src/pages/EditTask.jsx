
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTaskById, updateTask } from "../services/api";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing task
  useEffect(() => {
    async function fetchTask() {
      try {
        setLoading(true);
        setError("");

        const data = await getTaskById(id);

        setTitle(data.title || "");
        setDescription(data.description || "");
      } catch (err) {
        setError(err.message || "Failed to load task.");
      } finally {
        setLoading(false);
      }
    }

    fetchTask();
  }, [id]);

  // Update task
  async function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    if (title.trim().length > 100) {
      setError("Task title cannot exceed 100 characters.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await updateTask(id, {
        title: title.trim(),
        description: description.trim()
      });

      navigate("/tasks");
    } catch (err) {
      setError(err.message || "Failed to update task. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="dashboard">
        <p>Loading task...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>Edit Task</h1>
      <p>Update your study task information.</p>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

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

        <button type="submit" disabled={saving}>
          {saving ? "Saving Changes..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}

export default EditTask;
