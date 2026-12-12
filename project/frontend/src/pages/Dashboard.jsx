
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  CheckCircle2,
  Clock3,
  Users,
  ArrowRight,
  Plus,
  TrendingUp
} from "lucide-react";

import { getTasks, getContacts } from "../services/api";
import TaskList from "../components/TaskList";
import ContactList from "../components/ContactList";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [tasksData, contactsData] = await Promise.all([
          getTasks(),
          getContacts()
        ]);

        setTasks(tasksData);
        setContacts(contactsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  const progress = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  return (
    <div className="dashboard" id="dashboard">

      {/* Welcome Banner */}
      <div className="dashboard-header">
        <div className="welcome-content">
          <span className="welcome-label">YOUR PERSONAL STUDY SPACE</span>
          <h1>Welcome back! 👋</h1>
          <p>Stay focused, keep learning, and achieve your goals.</p>

          <Link to="/tasks/new" className="hero-button">
            <Plus size={18} />
            Create New Task
          </Link>
        </div>

        <div className="welcome-illustration">
          <BookOpen size={105} strokeWidth={1.2} />
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      {/* Statistics */}
      <div className="stats-container">

        <div className="stat-card stat-total">
          <div className="stat-icon">
            <BookOpen size={24} />
          </div>
          <h3>Total Tasks</h3>
          <h2>{loading ? "..." : totalTasks}</h2>
          <p>All your study activities</p>
        </div>

        <div className="stat-card stat-completed">
          <div className="stat-icon">
            <CheckCircle2 size={24} />
          </div>
          <h3>Completed</h3>
          <h2>{loading ? "..." : completedTasks}</h2>
          <p>Tasks successfully finished</p>
        </div>

        <div className="stat-card stat-pending">
          <div className="stat-icon">
            <Clock3 size={24} />
          </div>
          <h3>Pending</h3>
          <h2>{loading ? "..." : pendingTasks}</h2>
          <p>Tasks waiting for you</p>
        </div>

        <div className="stat-card stat-contacts">
          <div className="stat-icon">
            <Users size={24} />
          </div>
          <h3>Study Contacts</h3>
          <h2>{loading ? "..." : contacts.length}</h2>
          <p>Your study connections</p>
        </div>

      </div>

      {/* Progress Section */}
      <section className="progress-section">
        <div className="progress-info">
          <div>
            <span className="section-eyebrow">YOUR PERFORMANCE</span>
            <h2>Study Progress</h2>
            <p>Every completed task brings you closer to your goals.</p>
          </div>

          <div className="progress-icon">
            <TrendingUp size={25} />
          </div>
        </div>

        <div className="progress-content">
          <div
            className="circular-progress"
            style={{
              background: `conic-gradient(#7665e8 ${progress * 3.6}deg, #ebe9fa 0deg)`
            }}
          >
            <div className="circular-progress-inner">
              <strong>{loading ? "..." : `${progress}%`}</strong>
              <span>Completed</span>
            </div>
          </div>

          <div className="progress-details">
            <h3>{loading ? "Loading progress..." : "Keep up the great work!"}</h3>
            <p>
              You have completed {completedTasks} out of {totalTasks} study tasks.
            </p>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="progress-legend">
              <span>Completed: {completedTasks}</span>
              <span>Remaining: {pendingTasks}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tasks */}
      <section className="tasks-section" id="tasks">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">STAY ORGANIZED</span>
            <h2>My Study Tasks</h2>
            <p>Track your assignments and study activities.</p>
          </div>

          <Link to="/tasks" className="view-all-link">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <TaskList />
      </section>

      {/* Contacts */}
      <section className="tasks-section" id="contacts">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">STUDY TOGETHER</span>
            <h2>My Study Contacts</h2>
            <p>
              Connect with your study partners.
              {!loading && ` ${contacts.length} contacts available.`}
            </p>
          </div>

          <Link to="/contacts" className="view-all-link">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <ContactList />
      </section>

    </div>
  );
}

export default Dashboard;
