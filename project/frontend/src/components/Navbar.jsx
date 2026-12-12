
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="logo-icon">📚</span>
        <h2>StudyPlanner</h2>
      </div>

      <div className="navbar-links">
        <Link to="/">Dashboard</Link>
        <Link to="/tasks">My Tasks</Link>
        <Link to="/contacts">Contacts</Link>
      </div>

      <div className="navbar-profile">
        <span className="profile-avatar">M</span>
        <span>Mallika</span>
      </div>
    </nav>
  );
}

export default Navbar;
