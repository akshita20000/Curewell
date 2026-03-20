// src/components/UI.jsx

export function Navbar({ page, setPage }) {
  const tabs = [
    { id: 'view-doctors',         label: 'View Doctors' },
    { id: 'view-specializations', label: 'Specializations' },
    { id: 'view-surgeries',       label: "Today's Surgery" },
    { id: 'add-doctor',           label: 'Add Doctor' },
  ];
  return (
    <nav>
      <div className="brand">CureWell</div>
      <div className="nav-links">
        {tabs.map(t => (
          <button key={t.id} className={`nav-btn ${page === t.id ? 'on' : ''}`} onClick={() => setPage(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export function SpecBadge({ code }) {
  const map = { ANE: 'badge-ANE', CAR: 'badge-CAR', GYN: 'badge-GYN' };
  return <span className={`badge ${map[code] || 'badge-DEF'}`}>{code}</span>;
}

export function Alert({ ok, msg }) {
  if (!msg) return null;
  return (
    <div className={`alert ${ok ? 'alert-ok' : 'alert-err'}`}>
      <span>{ok ? '✓' : '⚠'}</span><span>{msg}</span>
    </div>
  );
}

export function FieldError({ msg }) {
  if (!msg) return null;
  return <div className="field-error">↑ {msg}</div>;
}

export function BackBtn({ onClick }) {
  return <button className="back-btn" onClick={onClick}>← Back</button>;
}

export function Loading({ text = 'Loading…' }) {
  return <div className="loading-row"><div className="spinner" />{text}</div>;
}

export function EmptyState({ icon, text }) {
  return (
    <div className="empty-state">
      <div className="icon">{icon}</div><p>{text}</p>
    </div>
  );
}

export function fmtTime(v) {
  if (v == null) return '—';
  const n = parseFloat(v), h = Math.floor(n), m = Math.round((n - h) * 100);
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
}

export function fmtDate(v) {
  if (!v) return '—';
  try { return new Date(v).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }); }
  catch { return v; }
}
