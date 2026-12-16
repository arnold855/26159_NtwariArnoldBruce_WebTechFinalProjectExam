import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getSession, clearSession } from "../utils/session";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getSession();

  function handleLogout() {
    clearSession();
    navigate("/login");
  }

  function isActive(path) {
    return location.pathname === path ? "active" : "";
  }

  const initials = user ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "";

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">⚖</span>
        LegalCase MS
      </Link>

      <nav className="nav-links">
        <Link to="/" className={isActive("/")}>Home</Link>
        <Link to="/about" className={isActive("/about")}>About</Link>
        <Link to="/contact" className={isActive("/contact")}>Contact</Link>

        {!user && (
          <>
            <Link to="/login" className={isActive("/login")}>Login</Link>
            <Link to="/register" className={isActive("/register")}>Register</Link>
          </>
        )}

        {user && user.role === "lawyer" && (
          <Link to="/dashboard-lawyer" className={isActive("/dashboard-lawyer")}>Dashboard</Link>
        )}

        {user && user.role === "client" && (
          <Link to="/dashboard-client" className={isActive("/dashboard-client")}>Dashboard</Link>
        )}

        {user && (
          <>
            <span className="nav-user-badge">
              <span className="nav-avatar">{initials}</span>
              <span className="nav-user-name">{user.name.split(" ")[0]}</span>
            </span>
            <button className="link-button" onClick={handleLogout}>Logout</button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
