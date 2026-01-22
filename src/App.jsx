import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ApplicationForm from "./components/ApplicationForm"; // MUST match default export

export default function App() {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem("applications");
    return saved ? JSON.parse(saved) : [];
  });

  const addApplication = (app) => setApplications([app, ...applications]);
  const deleteApplication = (id) => setApplications(applications.filter((a) => a.id !== id));
  const advanceStatus = (id) => {
    const order = ["Applied", "Interview", "Offer", "Rejected"];
    setApplications(
      applications.map((a) =>
        a.id === id
          ? { ...a, status: order[Math.min(order.indexOf(a.status) + 1, order.length - 1)] }
          : a
      )
    );
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <ApplicationForm onAdd={addApplication} />
        <Dashboard
          applications={applications}
          onDelete={deleteApplication}
          onStatusChange={advanceStatus}
        />
      </div>
    </>
  );
}
