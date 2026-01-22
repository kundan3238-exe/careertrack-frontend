import StatusBadge from "./StatusBadge";

export default function ApplicationCard({ app, onDelete, onStatusChange }) {
  return (
    <div
      className="card"
      style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
    >
      <div>
        <h3 style={{ marginBottom: "6px" }}>{app.company}</h3>
        <p style={{ marginBottom: "6px" }}>Role: {app.role}</p>
        <StatusBadge status={app.status} />
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() => onStatusChange(app.id)}
          style={{ background: "#f1c40f", color: "black", padding: "6px 10px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold" }}
        >
          Next Status
        </button>

        <button
          onClick={() => onDelete(app.id)}
          style={{ background: "#e74c3c", color: "white", padding: "6px 10px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold" }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
