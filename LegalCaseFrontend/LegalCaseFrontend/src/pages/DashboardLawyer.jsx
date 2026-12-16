import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSession } from "../utils/session";
import {
  fetchCasesForLawyer,
  fetchUsers,
  createCase,
  updateCase,
  updateCaseStatus,
  deleteCase,
} from "../utils/api";
import { getStats } from "../utils/stats";
import CaseCharts from "../components/CaseCharts";

function statusBadge(status) {
  if (status === "Open") return <span className="badge badge-open">Open</span>;
  if (status === "In Progress") return <span className="badge badge-progress">In Progress</span>;
  if (status === "Closed") return <span className="badge badge-closed">Closed</span>;
  return <span className="badge">{status}</span>;
}

function DashboardLawyer() {
  const navigate = useNavigate();
  const user = getSession();
  const formRef = useRef(null);

  const [cases, setCases] = useState([]);
  const [clients, setClients] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");

  const [actionMessage, setActionMessage] = useState({ text: "", isError: false });

  const [statusUpdating, setStatusUpdating] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Civil");
  const [status, setStatus] = useState("Open");
  const [clientId, setClientId] = useState("");
  const [filed, setFiled] = useState("");
  const [hearing, setHearing] = useState("");
  const [description, setDescription] = useState("");
  const [formMessage, setFormMessage] = useState({ text: "", isError: false });
  const [saving, setSaving] = useState(false);

  async function loadDashboard() {
    try {
      const [caseList, userList] = await Promise.all([
        fetchCasesForLawyer(user.id),
        fetchUsers(),
      ]);
      setCases(caseList);
      setClients(userList.filter((u) => u.role === "client"));
      setLoadError("");
    } catch (err) {
      setLoadError(err.message);
    }
  }

  useEffect(() => {
    if (!user || user.role !== "lawyer") { navigate("/login"); return; }
    loadDashboard();
  }, []);

  if (!user || user.role !== "lawyer") return null;

  function showAction(text, isError = false) {
    setActionMessage({ text, isError });
    setTimeout(() => setActionMessage({ text: "", isError: false }), 4000);
  }

  async function handleStatusToggle(caseId, newStatus) {
    setStatusUpdating(caseId);
    try {
      await updateCaseStatus(caseId, newStatus);
      await loadDashboard();
      showAction(`✓ Status of C-${caseId} changed to ${newStatus}.`);
    } catch (err) {
      showAction(err.message, true);
    } finally {
      setStatusUpdating("");
    }
  }

  function handleEditClick(c) {
    setEditingId(c.id);
    setTitle(c.title);
    setType(c.type);
    setStatus(c.status);
    setClientId(String(c.clientId));
    setFiled(c.filed || "");
    setHearing(c.hearing || "");
    setDescription(c.description || "");
    setFormMessage({ text: "", isError: false });
    setTimeout(() => formRef.current && formRef.current.scrollIntoView({ behavior: "smooth" }), 50);
  }

  function handleCancelEdit() {
    setEditingId(null);
    setTitle(""); setType("Civil"); setStatus("Open");
    setClientId(""); setFiled(""); setHearing(""); setDescription("");
    setFormMessage({ text: "", isError: false });
  }

  async function handleDelete(caseId) {
    if (!window.confirm(`Delete case C-${caseId}? This cannot be undone.`)) return;
    setDeletingId(caseId);
    try {
      await deleteCase(caseId);
      if (editingId === caseId) handleCancelEdit();
      await loadDashboard();
      showAction(`✓ Case C-${caseId} deleted successfully.`);
    } catch (err) {
      showAction(err.message, true);
    } finally {
      setDeletingId("");
    }
  }

  function validate() {
    if (!title.trim()) { setFormMessage({ text: "Please enter a case title.", isError: true }); return false; }
    if (!clientId)     { setFormMessage({ text: "Please choose a client.", isError: true }); return false; }
    if (!filed)        { setFormMessage({ text: "Please choose the filed date.", isError: true }); return false; }
    if (hearing && filed && hearing < filed) {
      setFormMessage({ text: "Hearing date cannot be before the filing date.", isError: true }); return false;
    }
    return true;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      if (editingId) {
        await updateCase(editingId, title, type, status, user.id, clientId, filed, hearing, description);
        setFormMessage({ text: `✓ Case C-${editingId} updated successfully.`, isError: false });
        setEditingId(null);
      } else {
        const newCase = await createCase(title, type, user.id, clientId, filed, hearing, description);
        setFormMessage({ text: `✓ Case C-${newCase.id} saved successfully.`, isError: false });
      }
      setTitle(""); setType("Civil"); setStatus("Open");
      setClientId(""); setFiled(""); setHearing(""); setDescription("");
      await loadDashboard();
    } catch (err) {
      setFormMessage({ text: err.message, isError: true });
    } finally {
      setSaving(false);
    }
  }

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
          <p>Manage your cases and add new ones from this dashboard.</p>
        </div>
        <span className="dash-banner-role">Lawyer Portal</span>
      </div>

      {actionMessage.text && (
        <p className={actionMessage.isError ? "error-text" : "success-text"} style={{ marginBottom: "12px" }}>
          {actionMessage.text}
        </p>
      )}

      {loadError && <p className="error-text">{loadError}</p>}

      <section className="stats">
        <div className="stat"><p>Total Cases</p><h2>{stats.total}</h2></div>
        <div className="stat"><p>Open</p><h2>{stats.open}</h2></div>
        <div className="stat"><p>In Progress</p><h2>{stats.inProgress}</h2></div>
        <div className="stat"><p>Closed</p><h2>{stats.closed}</h2></div>
        <div className="stat"><p>Upcoming Hearings</p><h2>{stats.upcomingHearings}</h2></div>
      </section>

      <CaseCharts cases={cases} title="Your Case Analytics" />

      <section className="two-column">
        <div>
          <div className="table-toolbar">
            <strong style={{ color: "var(--navy)", fontSize: "1.05rem" }}>Your Cases</strong>
            <input
              className="search-input"
              type="text"
              placeholder="Search cases..."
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
                  <th>Client</th>
                  <th>Hearing</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center", color: "var(--text-muted)", padding: "24px" }}>
                      {cases.length === 0 ? "No cases yet. Add one using the form." : "No cases match your search."}
                    </td>
                  </tr>
                )}
                {filtered.map((c) => {
                  const busy = statusUpdating === c.id || deletingId === c.id;
                  return (
                    <tr key={c.id}>
                      <td style={{ color: "var(--text-muted)", fontFamily: "monospace" }}>C-{c.id}</td>
                      <td style={{ fontWeight: 600 }}>{c.title}</td>
                      <td>{c.type}</td>
                      <td>{statusBadge(c.status)}</td>
                      <td>{c.clientName || "Unknown"}</td>
                      <td>
                        {c.hearing
                          ? <span style={{ color: "var(--navy)", fontWeight: 500 }}>{c.hearing}</span>
                          : <span style={{ color: "var(--text-muted)" }}>—</span>}
                      </td>
                      <td>
                        <div className="action-cell">
                          <select
                            value={c.status}
                            disabled={busy}
                            onChange={(e) => handleStatusToggle(c.id, e.target.value)}
                            style={{ padding: "4px 8px", borderRadius: "6px", fontSize: "0.82rem", border: "1.5px solid var(--border)", fontFamily: "inherit", cursor: "pointer" }}
                          >
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Closed">Closed</option>
                          </select>

                          <button
                            className="btn-small btn-edit"
                            disabled={busy}
                            onClick={() => handleEditClick(c)}
                          >
                            Edit
                          </button>

                          <button
                            className="btn-small btn-delete"
                            disabled={busy}
                            onClick={() => handleDelete(c.id)}
                          >
                            {deletingId === c.id ? "…" : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <form className="form-card" onSubmit={handleSubmit} noValidate ref={formRef}>
          <h2>{editingId ? `Edit Case C-${editingId}` : "New Case"}</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginTop: "4px" }}>
            {editingId ? "Update the details below and click Save." : "Fill in the details to register a new case."}
          </p>

          <label htmlFor="title">Case Title</label>
          <input id="title" type="text" placeholder="e.g. Smith vs. Jones" required value={title} onChange={(e) => setTitle(e.target.value)} />

          <label htmlFor="type">Case Type</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Civil">Civil</option>
            <option value="Criminal">Criminal</option>
            <option value="Labour">Labour</option>
            <option value="Corporate">Corporate</option>
          </select>

          {editingId && (
            <>
              <label htmlFor="status">Status</label>
              <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Closed">Closed</option>
              </select>
            </>
          )}

          <label htmlFor="clientId">Client</label>
          <select id="clientId" required value={clientId} onChange={(e) => setClientId(e.target.value)}>
            <option value="">— Select a client —</option>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <label htmlFor="filed">Filed Date</label>
          <input id="filed" type="date" required value={filed} onChange={(e) => setFiled(e.target.value)} />

          <label htmlFor="hearing">Hearing Date</label>
          <input id="hearing" type="date" value={hearing} onChange={(e) => setHearing(e.target.value)} />

          <label htmlFor="description">Description</label>
          <textarea id="description" rows="3" placeholder="Brief case description..." value={description} onChange={(e) => setDescription(e.target.value)} />

          {formMessage.text && (
            <p className={formMessage.isError ? "error-text" : "success-text"}>{formMessage.text}</p>
          )}

          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? (editingId ? "Updating..." : "Saving...") : (editingId ? "Update Case" : "Save Case")}
          </button>

          {editingId && (
            <button type="button" className="btn-secondary" onClick={handleCancelEdit} style={{ marginTop: "10px" }}>
              Cancel
            </button>
          )}
        </form>
      </section>
    </main>
  );
}

export default DashboardLawyer;
