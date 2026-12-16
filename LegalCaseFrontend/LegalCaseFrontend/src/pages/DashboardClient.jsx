import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSession } from "../utils/session";
import { fetchCasesForClient, fetchUsers } from "../utils/api";
import { getStats, namesById } from "../utils/stats";
import CaseCharts from "../components/CaseCharts";

function statusBadge(status) {
  if (status === "Open") return <span className="badge badge-open">Open</span>;
  if (status === "In Progress") return <span className="badge badge-progress">In Progress</span>;
  if (status === "Closed") return <span className="badge badge-closed">Closed</span>;
  return <span className="badge">{status}</span>;
}

function DashboardClient() {
  const navigate = useNavigate();
  const user = getSession();
  const [cases, setCases] = useState([]);
  const [names, setNames] = useState({});
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!user || user.role !== "client") { navigate("/login"); return; }
    Promise.all([fetchCasesForClient(user.id), fetchUsers()])
      .then(([caseList, userList]) => { setCases(caseList); setNames(namesById(userList)); })
      .catch((err) => setLoadError(err.message));
  }, []);

  if (!user || user.role !== "client") return null;

  const stats = getStats(cases);

  const filtered = cases.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.type.toLowerCase().includes(search.toLowerCase()) ||
    c.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="page">
      <div className="dash-banner">
        <div>
          <h1>Welcome back, {user.name}</h1>
          <p>Here's an overview of your legal cases and upcoming hearings.</p>
        </div>
        <span className="dash-banner-role">Client Portal</span>
      </div>

      {loadError && <p className="error-text">{loadError}</p>}

      <section className="stats">
        <div className="stat"><p>Total Cases</p><h2>{stats.total}</h2></div>
        <div className="stat"><p>Open</p><h2>{stats.open}</h2></div>
        <div className="stat"><p>In Progress</p><h2>{stats.inProgress}</h2></div>
        <div className="stat"><p>Closed</p><h2>{stats.closed}</h2></div>
        <div className="stat"><p>Upcoming Hearings</p><h2>{stats.upcomingHearings}</h2></div>
      </section>

      {/* Analytics charts - updates automatically when cases reload */}
      <CaseCharts cases={cases} title="Your Case Analytics" />

      <section>
        <div className="table-toolbar">
          <strong style={{ color: "var(--navy)", fontSize: "1.05rem" }}>Your Cases</strong>
          <input
            className="search-input"
            type="text"
            placeholder="Search by title, type or status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div style={{ overflowX: "auto" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Type</th>
              <th>Status</th>
              <th>Lawyer</th>
              <th>Hearing Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan="6" style={{ textAlign: "center", color: "var(--text-muted)", padding: "24px" }}>
                {cases.length === 0 ? "No cases assigned yet." : "No cases match your search."}
              </td></tr>
            )}
            {filtered.map((c) => (
              <tr key={c.id}>
                <td style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>C-{c.id}</td>
                <td style={{ fontWeight: 600 }}>{c.title}</td>
                <td>{c.type}</td>
                <td>{statusBadge(c.status)}</td>
                <td>{c.lawyerName || names[c.lawyerId] || "Unknown"}</td>
                <td>{c.hearing ? <span style={{ color: "var(--navy)", fontWeight: 500 }}>{c.hearing}</span> : <span style={{ color: "var(--text-muted)" }}>—</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </section>
    </main>
  );
}

export default DashboardClient;
