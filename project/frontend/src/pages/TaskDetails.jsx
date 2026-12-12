
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getTaskById } from "../services/api";

function TaskDetails() {
  const { id } = useParams();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTask() {
      try {
        const data = await getTaskById(id);
        setTask(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTask();
  }, [id]);

  if (loading) {
    return <p>Loading task details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!task) {
    return <p>Task not found.</p>;
  }

  return (
    <div className="dashboard">
      <h1>Task Details</h1>

      <div className="task-card">
        <h2>{task.title}</h2>

        <p>{task.description || "No description provided."}</p>

        <p>
          Status: {task.completed ? "Completed" : "Pending"}
        </p>

        <p>
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </p>
      </div>

      <Link to="/tasks">← Back to My Tasks</Link>
    </div>
  );
}

export default TaskDetails;
