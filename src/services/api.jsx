// Example in src/App.jsx or API file
const API_URL = "https://careertrack-backend.onrender.com";

// Fetch all applications
fetch(API_URL)
  .then(res => res.json())
  .then(data => setApplications(data));

// POST new application
fetch(API_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(newApp),
});
