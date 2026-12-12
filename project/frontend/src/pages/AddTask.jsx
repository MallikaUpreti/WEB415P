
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

    if (!title.trim()) {
      setError("Please enter a task title.");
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
      setError(err.message);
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
          <label>Task Title</label>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter task title"
            required
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Enter task description"
            rows="5"
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add Task"}
        </button>
      </form>
    </div>
  );
}

export default AddTask;
