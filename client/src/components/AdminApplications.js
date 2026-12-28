import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminApplications() {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "https://alumni-network-platform-gem8.onrender.com/api/applications",
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setApplications(res.data);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");

    await axios.put(
      `https://alumni-network-platform-gem8.onrender.com/api/applications/${id}`,
      { status },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    alert("Status updated successfully");
    fetchApplications();
  };

  return (
    <div>
      <h2>All Applications</h2>

      {applications.map((app) => (
        <div key={app._id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          <h3>{app.job.title} - {app.job.company}</h3>
          <p><strong>Student:</strong> {app.student.name}</p>
          <p><strong>Email:</strong> {app.student.email}</p>

          <select
            value={app.status || "Pending"}
            onChange={(e) => updateStatus(app._id, e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      ))}
    </div>
  );
}

export default AdminApplications;
