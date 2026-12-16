import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <main className="page">
      <section className="hero" style={{ padding: "60px 24px", marginBottom: "36px" }}>
        <p className="hero-subtitle">Who We Are</p>
        <h1 style={{ fontSize: "2.2rem" }}>About LegalCase MS</h1>
        <p className="welcome">
          Built to help law firms and independent lawyers keep track of their
          cases, clients, and hearing dates — without juggling spreadsheets or paper files.
        </p>
      </section>

      <section className="two-column" style={{ marginBottom: "40px" }}>
        <div className="card">
          <h3>Our Mission</h3>
          <p>
            To give legal professionals a simple, reliable tool to organize
            their caseload and stay on top of every deadline — from filing to verdict.
          </p>
        </div>
        <div className="card">
          <h3>Our Vision</h3>
          <p>
            To become a trusted digital companion for legal practices across Africa,
            making case tracking effortless for firms of any size.
          </p>
        </div>
      </section>

      <p className="section-title">Why Choose Us</p>
      <p className="section-sub">We built this platform with real legal workflows in mind.</p>

      <section className="features" style={{ marginBottom: "40px" }}>
        <div className="card">
          <h3>Fast &amp; Reliable</h3>
          <p>Instant access to all your cases and client data, no delays, no downtime.</p>
        </div>
        <div className="card">
          <h3>Secure by Design</h3>
          <p>Role-based access control keeps sensitive case data visible only to the right people.</p>
        </div>
        <div className="card">
          <h3>Client-Centered</h3>
          <p>Clients get their own portal to follow case progress without calling the office.</p>
        </div>
      </section>

      <div className="cta-strip">
        <h2>Join the platform today</h2>
        <p>Start managing your cases the professional way.</p>
        <Link to="/register" className="btn-primary">Get Started</Link>
      </div>
    </main>
  );
}

export default About;
