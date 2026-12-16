import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../utils/api";
import { setSession } from "../utils/session";

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await loginUser(email.trim().toLowerCase(), password, role);
      setSession(user);
      navigate(role === "lawyer" ? "/dashboard-lawyer" : "/dashboard-client");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-side">
        <h2>Welcome Back</h2>
        <p>Sign in to access your legal case dashboard and stay on top of every case and hearing.</p>
        <ul>
          <li>View all your active cases</li>
          <li>Track upcoming hearing dates</li>
          <li>Communicate with your lawyer or clients</li>
          <li>Secure, role-based access</li>
        </ul>
      </div>
      <div className="auth-form-side">
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <h2>Sign In</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "4px" }}>
            Choose your role and enter your credentials
          </p>

          <label htmlFor="role">I am a</label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="client">Client</option>
            <option value="lawyer">Lawyer</option>
          </select>

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="you@gmail.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
          <p className="muted">
            No account yet? <Link to="/register">Create one here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
