import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sidebar">
      <h2 className="logo">PulseWorks AI</h2>

      <p className="nav-heading">WORKSPACE</p>

      <NavLink to="/" end className="nav-link">
        📋 Tasks
      </NavLink>

      <NavLink to="/analytics" className="nav-link">
        📊 Analytics
      </NavLink>

      <NavLink to="/settings" className="nav-link">
        ⚙️ Settings
      </NavLink>

      <div className="sidebar-bottom">
        <p>AI Powered Workspace</p>
        <small>Version 1.0</small>
      </div>
    </nav>
  );
}

export default Navbar;
