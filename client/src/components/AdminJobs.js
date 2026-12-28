import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminJobs() {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "https://alumni-network-platform-gem8.onrender.com/api/jobs",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setJobs(res.data);

    } catch (err) {
      console.log("Failed to fetch jobs");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this job?"
  );

  if (!confirmDelete) return;

  try {
    const token = localStorage.getItem("token");

    await axios.delete(
      `https://alumni-network-platform-gem8.onrender.com/api/jobs/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert("Job deleted successfully");

    fetchJobs(); // refresh jobs list

  } catch (error) {
    console.error("Delete error:", error);
    alert("Failed to delete job");
  }
};


  return (
    <div>
      <h2>Manage Jobs</h2>

      {jobs.map((job) => (
        <div
          key={job._id}
          style={{ border: "1px solid gray", margin: 10, padding: 10 }}
        >
          <h3>{job.title}</h3>
          <p><strong>{job.company}</strong></p>
          <p>{job.location}</p>

          <button
            onClick={() => deleteJob(job._id)}
            style={{ backgroundColor: "red", color: "white" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminJobs;
