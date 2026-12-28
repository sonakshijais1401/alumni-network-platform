import React, { useEffect, useState } from "react";
import axios from "axios";

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "https://alumni-network-platform-gem8.onrender.com/api/jobs/myjobs",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setJobs(res.data);
    };

    fetchJobs();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Posted Jobs</h2>

      {jobs.map((job) => (
        <div key={job._id} style={{ border: "1px solid black", marginBottom: "10px", padding: "10px" }}>
          <h4>{job.title}</h4>
          <p>{job.company}</p>
          <p>{job.description}</p>
        </div>
      ))}
    </div>
  );
};

export default MyJobs;
