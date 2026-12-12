
import { Link } from "react-router-dom";

function TaskCard({
  id,
  title,
  description,
  completed,
  dueDate,
  onDelete,
  onToggleComplete
}) {
  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3>{title}</h3>

        <span className={completed ? "status completed" : "status pending"}>
          {completed ? "Completed" : "Pending"}
        </span>
      </div>

      <p>{description}</p>

      <div className="task-card-footer">
        <span>📅 {dueDate}</span>
        <span>{completed ? "✓ Finished" : "⏳ In Progress"}</span>
      </div>

      {id && (
        <>
          <Link to={`/tasks/${id}`}>View Details →</Link>

          <Link to={`/tasks/edit/${id}`} className="edit-task-link">
            Edit Task
          </Link>
        </>
      )}

      {typeof onToggleComplete === "function" && (
        <button
          type="button"
          onClick={() => onToggleComplete(id, !completed)}
        >
          {completed ? "Mark as Pending" : "Mark as Completed"}
        </button>
      )}

      {typeof onDelete === "function" && (
        <button
          type="button"
          onClick={() => onDelete(id)}
          className="delete-task-button"
        >
          Delete Task
        </button>
      )}
    </div>
  );
}

export default TaskCard;
