import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import JobList from "../components/JobList";
import PostJobForm from "../components/PostJobForm";
import AdminPanel from "../components/AdminPanel";
import StudentDashboard from "../components/StudentDashboard";
import AdminJobs from "../components/AdminJobs";
import AdminApplications from "../components/AdminApplications";



function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    // 🔐 If token missing → redirect to login
    if (!token) {
      navigate("/");
      return;
    }

    // ✅ Fetch logged-in user
    axios
      .get("https://alumni-network-platform-gem8.onrender.com/api/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setUser(res.data))
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/");
      });

    // ✅ Fetch all jobs
    axios
      .get("https://alumni-network-platform-gem8.onrender.com/api/jobs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setJobs(res.data))
      .catch(() => console.log("Jobs fetch failed"));
  }, [navigate]);

  // 🔓 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!user) return <p>Loading dashboard...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <h3>
        Welcome, {user.email} ({user.role})
      </h3>

      <button onClick={handleLogout}>Logout</button>

      <hr />

      {/* =========================
          ROLE BASED UI
      ========================= */}

      {/* STUDENT */}
  
       {user.role === "student" && (
  <>
        <h2>Student Panel</h2>

        <button
      onClick={() => navigate("/jobs")}
      style={{
        padding: "10px 20px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
      }}
    >
      View Jobs
    </button>
  </>
)}


      {/* ALUMNI */}
      {user.role === "alumni" && (
        <>
          <PostJobForm />
          <JobList jobs={jobs} role={user.role} />
        </>
      )}

      {/* ADMIN */}
      {user.role === "admin" && (
         <>
      <AdminJobs />
      <AdminApplications />
        </>
      )}

    </div>
  );
}

export default Dashboard;




