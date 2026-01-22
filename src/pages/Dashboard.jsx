import ApplicationCard from "../components/ApplicationCard";

export default function Dashboard({ applications, onDelete, onStatusChange }) {
  return (
    <>
      <h1>My Applications</h1>
      {applications.length === 0 && <p>No applications yet.</p>}
      {applications.map((app) => (
        <ApplicationCard
          key={app.id}
          app={app}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </>
  );
}
