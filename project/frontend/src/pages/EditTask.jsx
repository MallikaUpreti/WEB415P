
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTaskById, updateTask } from "../services/api";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTask() {
      try {
        const data = await getTaskById(id);
        setTitle(data.title);
        setDescription(data.description || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTask();
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    try {
      setError("");

      await updateTask(id, {
        title: title.trim(),
        description: description.trim()
      });

      navigate("/tasks");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <p>Loading task...</p>;
  }

  return (
    <div className="dashboard">
      <h1>Edit Task</h1>
      <p>Update your study task information.</p>

      <form onSubmit={handleSubmit} className="task-form">
        <div>
          <label>Task Title</label>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows="5"
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default EditTask;
