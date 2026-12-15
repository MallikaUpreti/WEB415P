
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

  // Search and filter
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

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

  // Reset page when search or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filter]);

  // Delete task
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

  // Mark task as completed or pending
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

  // Search and filter tasks
  const filteredTasks = tasks.filter((task) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (task.title || "").toLowerCase().includes(search) ||
      (task.description || "").toLowerCase().includes(search);

    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && task.completed) ||
      (filter === "pending" && !task.completed);

    return matchesSearch && matchesFilter;
  });

  // Pagination calculation
  const totalPages = Math.ceil(
    filteredTasks.length / tasksPerPage
  );

  const startIndex = (currentPage - 1) * tasksPerPage;
  const endIndex = startIndex + tasksPerPage;

  const currentTasks = filteredTasks.slice(
    startIndex,
    endIndex
  );

  return (
    <div className="dashboard">
      <h1>My Study Tasks</h1>
      <p>Manage and track your study activities.</p>

      <Link to="/tasks/new" className="add-task-link">
        + Add New Task
      </Link>

      {/* Search input */}
      <div className="task-controls">
        <input
          type="text"
          placeholder="Search tasks by title or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Filter dropdown */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Tasks</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {loading && <p>Loading tasks...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && tasks.length === 0 && (
        <p>No tasks found. Add your first task!</p>
      )}

      {!loading && !error && tasks.length > 0 && (
        <>
          <p>
            Showing {filteredTasks.length} of {tasks.length} tasks
          </p>

          {filteredTasks.length === 0 ? (
            <p>No matching tasks found.</p>
          ) : (
            <>
              <div className="task-list">
                {currentTasks.map((task) => (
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

              {/* Pagination buttons */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() =>
                      setCurrentPage((page) => page - 1)
                    }
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>

                  <span>
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    onClick={() =>
                      setCurrentPage((page) => page + 1)
                    }
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default Tasks;
