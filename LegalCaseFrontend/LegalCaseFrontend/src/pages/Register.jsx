import React, { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../utils/api";

function Register() {
  const [role, setRole] = useState("client");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      await registerUser(fullName.trim(), email.trim().toLowerCase(), phone.trim(), password, role);
      setSuccess(true);
      setFullName(""); setEmail(""); setPhone(""); setPassword(""); setConfirmPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-side">
        <h2>Join the Platform</h2>
        <p>Create your account and start managing legal cases the professional way — whether you're a lawyer or a client.</p>
        <ul>
          <li>Free to register</li>
          <li>Separate portals for lawyers and clients</li>
          <li>Instant access after registration</li>
          <li>Your data stays private and secure</li>
        </ul>
      </div>
      <div className="auth-form-side">
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <h2>Create Account</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "4px" }}>
            Fill in your details to get started
          </p>

          <label htmlFor="role">I am registering as</label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="client">Client</option>
            <option value="lawyer">Lawyer</option>
          </select>

          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            placeholder="Your full name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="tel"
            placeholder="+250 7XX XXX XXX"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="At least 6 characters"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Repeat your password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {error && <p className="error-text">{error}</p>}
          {success && (
            <p className="success-text">
              ✓ Account created successfully! You can now <Link to="/login">sign in</Link>.
            </p>
          )}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
          <p className="muted">
            Already have an account? <Link to="/login">Sign in here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
