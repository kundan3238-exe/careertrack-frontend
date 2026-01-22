import { useState } from "react";

export default function ApplicationForm({ onAdd }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!company || !role) return;

    onAdd({
      id: Date.now(),
      company,
      role,
      status,
    });

    setCompany("");
    setRole("");
    setStatus("Applied");
  };

  return (
    <form className="card" onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
      <h2 style={{ marginBottom: "12px" }}>Add New Application</h2>

      <input
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "none" }}
      />

      <input
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "none" }}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "8px", border: "none" }}
      >
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

      <button
        style={{
          padding: "10px 16px",
          borderRadius: "8px",
          border: "none",
          background: "#2ecc71",
          color: "black",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Add Application
      </button>
    </form>
  );
}
