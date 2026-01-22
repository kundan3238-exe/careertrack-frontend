export default function StatusBadge({ status }) {
  const colors = {
    Applied: "#3498db",     // Blue
    Interview: "#f1c40f",   // Yellow
    Offer: "#2ecc71",       // Green
    Rejected: "#e74c3c",    // Red
  };

  return (
    <span
      className="status-badge"
      style={{ backgroundColor: colors[status] || "#7f8c8d" }}
    >
      {status}
    </span>
  );
}
