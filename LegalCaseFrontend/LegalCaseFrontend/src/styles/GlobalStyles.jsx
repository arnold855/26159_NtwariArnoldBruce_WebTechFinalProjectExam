import React from "react";

const css = `
:root {
  --navy: #0f1b33;
  --navy-mid: #1a2e4a;
  --navy-dark: #0a1220;
  --gold: #c9a94a;
  --gold-light: #e2c06a;
  --bg: #f0f2f8;
  --bg-card: #ffffff;
  --text: #23293a;
  --text-muted: #6b7280;
  --border: #dde1ec;
  --error: #c0392b;
  --success: #2e7d32;
  --shadow-sm: 0 1px 4px rgba(10,20,40,0.08);
  --shadow-md: 0 4px 20px rgba(10,20,40,0.14);
  --shadow-lg: 0 8px 32px rgba(10,20,40,0.18);
  --radius: 10px;
  --transition: 0.22s ease;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', 'Segoe UI', system-ui, Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}

.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}

.navbar {
  background: linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  height: 66px;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 16px rgba(10,20,40,0.4);
}

.brand {
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--gold);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  letter-spacing: 0.2px;
  transition: opacity var(--transition);
}

.brand:hover { opacity: 0.88; }

.brand-icon {
  width: 34px;
  height: 34px;
  background: var(--gold);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  color: var(--navy-dark);
  font-weight: 900;
  flex-shrink: 0;
}

.nav-links {
  display: flex;
  gap: 4px;
  align-items: center;
}

.nav-links a {
  color: #c8d0e0;
  text-decoration: none;
  font-size: 0.9rem;
  padding: 6px 14px;
  border-radius: 6px;
  transition: background var(--transition), color var(--transition);
  font-weight: 500;
  position: relative;
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 14px;
  right: 14px;
  height: 2px;
  background: var(--gold);
  border-radius: 2px;
  transform: scaleX(0);
  transition: transform var(--transition);
}

.nav-links a:hover::after,
.nav-links a.active::after { transform: scaleX(1); }

.nav-links a:hover {
  background: rgba(201,168,76,0.15);
  color: var(--gold);
}

.nav-links a.active {
  color: var(--gold);
  background: rgba(201,168,76,0.12);
}

.link-button {
  color: #c8d0e0;
  font-size: 0.9rem;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  cursor: pointer;
  padding: 6px 14px;
  border-radius: 6px;
  font-weight: 500;
  transition: background var(--transition), color var(--transition), border-color var(--transition);
  font-family: inherit;
}

.link-button:hover {
  background: rgba(201,169,74,0.2);
  color: var(--gold);
  border-color: var(--gold);
}

.link-button:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 2px;
}

.nav-user-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 20px;
  padding: 4px 12px 4px 6px;
  margin-right: 4px;
}

.nav-avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--gold);
  color: var(--navy-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
}

.nav-user-name {
  font-size: 0.85rem;
  color: #d0daea;
  font-weight: 500;
}

.footer {
  background: var(--navy-dark);
  color: #8a96b0;
  padding: 12px 32px;
  font-size: 0.82rem;
}

.footer-inner {
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 32px;
  padding-bottom: 28px;
  border-bottom: 1px solid rgba(255,255,255,0.07);
}

.footer-brand {
  color: var(--gold);
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 8px;
  display: block;
}

.footer-tagline {
  color: #6b7a96;
  font-size: 0.85rem;
  line-height: 1.6;
}

.footer-col h4 {
  color: #c8d0e0;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 12px;
}

.footer-col a {
  display: block;
  color: #6b7a96;
  text-decoration: none;
  margin-bottom: 7px;
  transition: color 0.15s;
}

.footer-col a:hover {
  color: var(--gold);
}

.footer-bottom {
  max-width: 1000px;
  margin: 0 auto;
  text-align: center;
  color: #4a5568;
  font-size: 0.82rem;
}

@media (max-width: 700px) {
  .footer-inner { grid-template-columns: 1fr; }
}

.page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 24px;
}

.page.narrow {
  max-width: 480px;
}

.two-column {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  margin-top: 24px;
}

@media (max-width: 700px) {
  .two-column {
    grid-template-columns: 1fr;
  }
}

.hero {
  text-align: center;
  padding: 90px 24px;
  background:
    linear-gradient(rgba(10, 20, 40, 0.68), rgba(10, 20, 40, 0.68)),
    url("/001.png") center/cover no-repeat;
  border-radius: var(--radius);
  margin-bottom: 40px;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(201,168,76,0.08) 0%, transparent 60%);
  pointer-events: none;
}

.hero h1 {
  font-size: 2.8rem;
  color: var(--gold);
  margin-bottom: 6px;
  letter-spacing: -0.5px;
  text-shadow: 0 2px 12px rgba(0,0,0,0.4);
}

.hero-subtitle {
  color: var(--gold-light);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 16px;
  opacity: 0.85;
}

.tagline {
  color: #f0d080;
  font-weight: bold;
  letter-spacing: 1px;
  margin-top: 0;
}

.welcome {
  max-width: 580px;
  margin: 0 auto 28px;
  color: #c8d4e8;
  font-size: 1.05rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
}

.stats-bar {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 40px;
}

.stats-bar-item {
  background: white;
  border-radius: var(--radius);
  padding: 20px 16px;
  text-align: center;
  box-shadow: var(--shadow-sm);
  border-bottom: 3px solid var(--gold);
}

.stats-bar-item .sbi-num {
  font-size: 2rem;
  font-weight: 800;
  color: var(--navy);
  line-height: 1;
}

.stats-bar-item .sbi-label {
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-top: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

@media (max-width: 600px) {
  .stats-bar { grid-template-columns: 1fr; }
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 32px;
}

@media (max-width: 800px) {
  .features {
    grid-template-columns: 1fr;
  }
}

.card {
  background: var(--bg-card);
  border-radius: var(--radius);
  padding: 28px 24px;
  box-shadow: var(--shadow-sm);
  border-top: 4px solid var(--gold);
  transition: box-shadow 0.2s, transform 0.2s;
}

.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-3px);
}

.card-icon {
  font-size: 1.8rem;
  margin-bottom: 12px;
  display: block;
}

.card h3 {
  color: var(--navy);
  margin-top: 0;
  margin-bottom: 8px;
  font-size: 1.05rem;
}

.card p {
  color: var(--text-muted);
  font-size: 0.92rem;
  line-height: 1.6;
  margin: 0;
}

.section-title {
  font-size: 1.5rem;
  color: var(--navy);
  margin-bottom: 6px;
  font-weight: 700;
}

.section-sub {
  color: var(--text-muted);
  font-size: 0.95rem;
  margin-bottom: 24px;
}

.cta-strip {
  background: linear-gradient(135deg, var(--navy-dark), var(--navy));
  border-radius: var(--radius);
  padding: 48px 32px;
  text-align: center;
  margin-top: 48px;
}

.cta-strip h2 {
  color: var(--gold);
  font-size: 1.7rem;
  margin-bottom: 10px;
}

.cta-strip p {
  color: #c0cce0;
  margin-bottom: 24px;
  font-size: 0.97rem;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--gold);
  color: var(--navy-dark);
  border: none;
  padding: 12px 26px;
  border-radius: 7px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background 0.18s, transform 0.15s, box-shadow 0.18s;
  box-shadow: 0 2px 8px rgba(201,168,76,0.3);
  font-family: inherit;
}

.btn-primary:hover {
  background: var(--gold-light);
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(201,168,76,0.4);
}

.btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  color: white;
  border: 2px solid rgba(255,255,255,0.5);
  padding: 11px 24px;
  border-radius: 7px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  font-size: 0.95rem;
  transition: border-color 0.18s, background 0.18s;
  font-family: inherit;
}

.btn-outline:hover {
  border-color: var(--gold);
  color: var(--gold);
  background: rgba(201,168,76,0.08);
}

.form-card {
  background: var(--bg-card);
  border-radius: var(--radius);
  padding: 32px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
}

.form-card h2 {
  color: var(--navy);
  margin-bottom: 4px;
  font-size: 1.3rem;
}

.form-card label {
  margin-top: 16px;
  margin-bottom: 5px;
  font-weight: 600;
  font-size: 0.85rem;
  color: var(--navy);
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.form-card input,
.form-card select,
.form-card textarea {
  padding: 11px 14px;
  border: 1.5px solid var(--border);
  border-radius: 7px;
  font-size: 0.95rem;
  font-family: inherit;
  background: #fafbfd;
  color: var(--text);
  transition: border-color 0.18s, box-shadow 0.18s;
  outline: none;
}

.form-card input:focus,
.form-card select:focus,
.form-card textarea:focus {
  border-color: var(--navy);
  box-shadow: 0 0 0 3px rgba(26,46,74,0.1);
  background: white;
}

.form-card button {
  margin-top: 22px;
}

.auth-page {
  min-height: calc(100vh - 64px);
  display: flex;
  align-items: stretch;
}

.auth-side {
  flex: 1;
  background: linear-gradient(160deg, var(--navy-dark) 0%, var(--navy) 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 60px 48px;
  color: white;
}

.auth-side h2 {
  color: var(--gold);
  font-size: 1.8rem;
  margin-bottom: 12px;
}

.auth-side p {
  color: #8a9ab8;
  line-height: 1.7;
  font-size: 0.95rem;
}

.auth-side ul {
  margin-top: 20px;
  padding-left: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.auth-side ul li {
  color: #a0b0cc;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.auth-side ul li::before {
  content: '✓';
  color: var(--gold);
  font-weight: 700;
}

.auth-form-side {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 32px;
  background: var(--bg);
}

.auth-form-side .form-card {
  width: 100%;
  max-width: 420px;
}

@media (max-width: 768px) {
  .auth-side { display: none; }
  .auth-page { display: block; }
  .auth-form-side { padding: 24px 16px; }
}

.error-text {
  color: var(--error);
  margin: 10px 0 0;
  font-size: 0.88rem;
  background: #fdf0ef;
  border: 1px solid #f5c6c2;
  border-radius: 6px;
  padding: 8px 12px;
}

.success-text {
  color: var(--success);
  margin: 10px 0 0;
  font-size: 0.88rem;
  background: #f0faf0;
  border: 1px solid #b8ddb8;
  border-radius: 6px;
  padding: 8px 12px;
}

.muted {
  color: var(--text-muted);
  font-size: 0.88rem;
  margin-top: 16px;
  text-align: center;
}

.muted a {
  color: var(--navy);
  font-weight: 600;
  text-decoration: none;
}

.muted a:hover {
  color: var(--gold);
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 24px 0;
}

.stat {
  flex: 1;
  min-width: 140px;
  background: linear-gradient(135deg, var(--navy) 0%, var(--navy-dark) 100%);
  color: white;
  text-align: center;
  padding: 22px 16px;
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
  border-bottom: 3px solid var(--gold);
  transition: transform 0.18s;
}

.stat:hover {
  transform: translateY(-2px);
}

.stat p {
  margin: 0;
  font-size: 0.78rem;
  color: #8a9ab8;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  font-weight: 600;
}

.stat h2 {
  margin: 8px 0 0;
  color: var(--gold);
  font-size: 2rem;
  font-weight: 800;
}

.spinner-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 24px;
  gap: 16px;
  color: var(--text-muted);
  font-size: 0.92rem;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--border);
  border-top-color: var(--navy);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.toast {
  position: fixed;
  bottom: 28px;
  right: 28px;
  background: var(--navy-dark);
  color: white;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 0.88rem;
  font-weight: 500;
  box-shadow: 0 4px 20px rgba(10,20,40,0.35);
  z-index: 999;
  display: flex;
  align-items: center;
  gap: 10px;
  animation: slideUp 0.25s ease;
  max-width: 320px;
}

.toast-success { border-left: 4px solid #4caf50; }
.toast-error   { border-left: 4px solid var(--error); }

@keyframes slideUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

.skeleton-row td {
  padding: 14px;
}

.skeleton-cell {
  height: 14px;
  border-radius: 6px;
  background: linear-gradient(90deg, #e8eaf0 25%, #f4f5f8 50%, #e8eaf0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite;
}

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.empty-state {
  text-align: center;
  padding: 48px 24px;
  color: var(--text-muted);
}

.empty-state-icon {
  font-size: 2.8rem;
  margin-bottom: 12px;
  display: block;
  opacity: 0.5;
}

.empty-state p {
  font-size: 0.95rem;
  margin: 0;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  background: var(--bg-card);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.data-table th,
.data-table td {
  padding: 13px 14px;
  text-align: left;
  border-bottom: 1px solid #eef0f5;
  font-size: 0.88rem;
}

.data-table th {
  background: var(--navy);
  color: #c8d0e0;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  font-weight: 600;
}

.data-table tbody tr:hover {
  background: #f5f7fc;
}

.data-table tbody tr:last-child td {
  border-bottom: none;
}

.badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.3px;
}

.badge-open {
  background: #e8f4fd;
  color: #1565c0;
}

.badge-progress {
  background: #fff8e1;
  color: #e65100;
}

.badge-closed {
  background: #e8f5e9;
  color: #2e7d32;
}

.table-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 10px;
}

.search-input {
  padding: 8px 14px;
  border: 1.5px solid var(--border);
  border-radius: 7px;
  font-size: 0.9rem;
  font-family: inherit;
  outline: none;
  background: white;
  min-width: 220px;
  transition: border-color 0.18s;
}

.search-input:focus {
  border-color: var(--navy);
}

.dash-banner {
  background: linear-gradient(135deg, var(--navy-dark), var(--navy));
  border-radius: var(--radius);
  padding: 24px 28px;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.dash-banner h1 {
  color: white;
  font-size: 1.4rem;
  margin: 0;
}

.dash-banner p {
  color: #8a9ab8;
  font-size: 0.88rem;
  margin: 4px 0 0;
}

.dash-banner-role {
  background: rgba(201,168,76,0.15);
  border: 1px solid rgba(201,168,76,0.3);
  color: var(--gold);
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 0.82rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.back-to-top {
  position: fixed;
  bottom: 32px;
  right: 32px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--gold);
  color: var(--navy-dark);
  border: none;
  font-size: 1.2rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(201,168,76,0.45);
  transition: background 0.18s, transform 0.18s;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-to-top:hover {
  background: var(--gold-light);
  transform: translateY(-3px);
}

.legal-tip-banner {
  background: linear-gradient(135deg, var(--navy-dark), var(--navy));
  border-left: 4px solid var(--gold);
  border-radius: var(--radius);
  padding: 14px 20px;
  margin: 32px 0;
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.tip-label {
  color: var(--gold);
  font-weight: 700;
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  white-space: nowrap;
}

.tip-text {
  color: #c0cce0;
  font-size: 0.9rem;
  transition: opacity 0.4s ease;
}

`;

const extraCss = `
.btn-small {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: background var(--transition), color var(--transition), border-color var(--transition);
  white-space: nowrap;
}

.btn-small:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.btn-edit {
  background: transparent;
  color: var(--navy);
  border: 1.5px solid var(--navy);
}

.btn-edit:hover:not(:disabled) {
  background: var(--navy);
  color: white;
}

.btn-delete {
  background: transparent;
  color: var(--error);
  border: 1.5px solid var(--error);
}

.btn-delete:hover:not(:disabled) {
  background: var(--error);
  color: white;
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  border-radius: 7px;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  background: transparent;
  color: var(--text-muted);
  border: 1.5px solid var(--border);
  transition: background var(--transition), border-color var(--transition);
  width: 100%;
}

.btn-secondary:hover {
  background: #f0f2f8;
  border-color: var(--navy);
  color: var(--navy);
}

.action-cell {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
}

.charts-section {
  margin: 32px 0;
}

.charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 900px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
}

.chart-card {
  background: var(--bg-card);
  border-radius: var(--radius);
  border: 1px solid var(--border);
  padding: 20px 16px 12px;
  box-shadow: var(--shadow-sm);
}

.chart-title {
  font-size: 0.97rem;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 2px;
}

.chart-subtitle {
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-bottom: 14px;
}

.stats-bar-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 40px;
}

@media (max-width: 800px) {
  .stats-bar-4 { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 480px) {
  .stats-bar-4 { grid-template-columns: 1fr; }
}
`;

function GlobalStyles() {
  return <style>{css + extraCss}</style>;
}

export default GlobalStyles;
