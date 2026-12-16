import React, { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(false);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in every field.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSent(true);
    setName(""); setEmail(""); setMessage("");
  }

  return (
    <main className="page">
      <p className="section-title">Contact Us</p>
      <p className="section-sub">We're here to help. Reach out and we'll respond within 24 hours.</p>

      <section className="two-column">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="card">
            <span className="card-icon"></span>
            <h3>Our Office</h3>
            <p>KG 7 Ave, Kigali, Rwanda</p>
          </div>
          <div className="card">
            <span className="card-icon"></span>
            <h3>Phone</h3>
            <p>+250 786 999 221</p>
          </div>
          <div className="card">
            <span className="card-icon">✉️</span>
            <h3>Email</h3>
            <p>info@legalcase.rw</p>
          </div>
          <div className="card">
            <span className="card-icon"></span>
            <h3>Working Hours</h3>
            <p>Monday – Friday: 8:00 AM – 5:00 PM</p>
          </div>
        </div>

        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <h2>Send a Message</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "4px" }}>
            We'll get back to you as soon as possible.
          </p>

          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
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

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows="5"
            placeholder="How can we help you?"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          {error && <p className="error-text">{error}</p>}
          {sent && <p className="success-text">✓ Message sent! We'll get back to you soon.</p>}

          <button type="submit" className="btn-primary">Send Message</button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
