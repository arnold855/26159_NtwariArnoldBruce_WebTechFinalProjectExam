import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import LegalTipBanner from "../components/LegalTipBanner";
import { fetchStats } from "../utils/api";

function useCountUp(target) {
  const [value, setValue] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (typeof target !== "number" || target <= 0) {
      setValue(target || 0);
      return;
    }
    const duration = 1000;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(step);
    }

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target]);

  return value;
}

function StatCard({ num, label, suffix }) {
  const animated = useCountUp(typeof num === "number" ? num : 0);
  const display = typeof num === "number" ? animated + (suffix || "") : num;
  return (
    <div className="stats-bar-item">
      <div className="sbi-num">{display}</div>
      <div className="sbi-label">{label}</div>
    </div>
  );
}

function Home() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats()
      .then(setStats)
      .catch(() => setStats(null));
  }, []);

  const total    = stats ? stats.totalCases    : (stats === null ? "—" : "…");
  const lawyers  = stats ? stats.totalLawyers  : (stats === null ? "—" : "…");
  const clients  = stats ? stats.totalClients  : (stats === null ? "—" : "…");
  const resolved = stats ? stats.resolvedRate  : (stats === null ? "—" : "…");

  return (
    <main className="page">
      <section className="hero">
        <p className="hero-subtitle">Professional Legal Platform</p>
        <h1>Legal Case Management System</h1>
        <p className="welcome">
          A modern platform where lawyers and clients track legal cases,
          hearings, and progress — securely and efficiently, in one place.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn-primary">Get Started Free</Link>
          <Link to="/about" className="btn-outline">Learn More</Link>
        </div>
      </section>

      <div className="stats-bar-4">
        <StatCard num={typeof total   === "number" ? total   : null} label="CASES MANAGED"      suffix="" />
        <StatCard num={typeof lawyers === "number" ? lawyers : null} label="REGISTERED LAWYERS" suffix="" />
        <StatCard num={typeof clients === "number" ? clients : null} label="REGISTERED CLIENTS" suffix="" />
        <StatCard num={typeof resolved=== "number" ? resolved: null} label="CASES RESOLVED"     suffix="%" />
      </div>

      <p className="section-title">Everything You Need</p>
      <p className="section-sub">Powerful tools built for legal professionals and their clients.</p>

      <section className="features">
        <div className="card">
          <span className="card-icon"></span>
          <h3>Case Management</h3>
          <p>Create, organize, and follow up on every case from a single dashboard with full history.</p>
        </div>
        <div className="card">
          <span className="card-icon"></span>
          <h3>Client Management</h3>
          <p>Keep client details linked to the cases they're involved in, always up to date.</p>
        </div>
        <div className="card">
          <span className="card-icon"></span>
          <h3>Hearing Tracking</h3>
          <p>See upcoming hearing dates at a glance so no deadline is ever missed.</p>
        </div>
        <div className="card">
          <span className="card-icon"></span>
          <h3>Secure Access</h3>
          <p>Role-based access ensures lawyers and clients only see what they need to see.</p>
        </div>
        <div className="card">
          <span className="card-icon"></span>
          <h3>Live Analytics</h3>
          <p>Monthly charts and live stats give you an instant overview of your caseload trends.</p>
        </div>
        <div className="card">
          <span className="card-icon"></span>
          <h3>Case Descriptions</h3>
          <p>Attach detailed notes and descriptions to every case for complete documentation.</p>
        </div>
      </section>

      <LegalTipBanner />

      <div className="cta-strip">
        <h2>Ready to get organized?</h2>
        <p>Join hundreds of legal professionals already using the platform.</p>
        <Link to="/register" className="btn-primary">Create Your Account</Link>
      </div>
    </main>
  );
}

export default Home;
