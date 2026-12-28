import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import JobList from "./JobList";

function StudentDashboard() {

  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {

    const fetchJobs = async () => {
      try {
        const res = await axios.get(
          "https://alumni-network-platform-gem8.onrender.com/api/jobs",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        setJobs(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchApplications = async () => {
      try {
        const res = await axios.get(
          "https://alumni-network-platform-gem8.onrender.com/api/applications/my-applications",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        setApplications(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchJobs();
    fetchApplications();

  }, [token]);

  // FILTER JOBS
  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <h2 className="text-3xl font-bold mb-6">
        🎓 Student Dashboard
      </h2>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

        <div className="bg-white shadow rounded-xl p-5 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Total Jobs</p>
            <h3 className="text-2xl font-bold">{jobs.length}</h3>
          </div>
          <span className="text-3xl">💼</span>
        </div>

        <div className="bg-white shadow rounded-xl p-5 flex justify-between items-center">
          <div>
            <p className="text-gray-500">Applications</p>
            <h3 className="text-2xl font-bold">{applications.length}</h3>
          </div>
          <span className="text-3xl">📄</span>
        </div>

      </div>

      {/* ACTION BUTTONS */}
      <div className="mb-6 flex gap-3">
        <button
          onClick={() => navigate("/jobs")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          Browse Jobs
        </button>

        <button
          onClick={() => navigate("/alumni")}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
        >
          Connect Alumni
        </button>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="🔍 Search jobs by title or company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* JOB LIST */}
      <div className="bg-white p-5 rounded-xl shadow mb-8">
        <h3 className="text-xl font-semibold mb-4">
          Available Jobs ({filteredJobs.length})
        </h3>

        <JobList jobs={filteredJobs} role="student" />
      </div>

      {/* 🔥 MY APPLICATIONS (UPGRADED UI) */}
      <div>
        <h3 className="text-2xl font-bold mb-6">
          📌 My Applications
        </h3>

        {applications.length === 0 ? (
          <p className="text-gray-500">No applications yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">

            {applications.map((app) => (
              <div
                key={app._id}
                className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition duration-300"
              >

                {/* HEADER */}
                <div className="flex items-center gap-4 mb-4">

                  <img
                    src={
                      app.job?.logo ||
                      `https://logo.clearbit.com/${app.job?.company?.toLowerCase()}.com`
                    }
                    alt="logo"
                    className="w-12 h-12 rounded object-contain border"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/50";
                    }}
                  />

                  <div>
                    <h4 className="text-lg font-bold">
                      {app.job?.title}
                    </h4>

                    <p className="text-gray-600">
                      {app.job?.company}
                    </p>
                  </div>
                </div>

                {/* DETAILS */}
                <p className="text-sm text-gray-500 mb-2">
                  📍 {app.job?.location || "Remote"}
                </p>

                <p className="text-sm text-gray-500 mb-3">
                  📅 Applied on:{" "}
                  {new Date(app.createdAt).toLocaleDateString()}
                </p>

                {/* STATUS */}
                <div className="mb-4">
                  {app.status === "Approved" && (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      ✅ Approved
                    </span>
                  )}

                  {app.status === "Rejected" && (
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      ❌ Rejected
                    </span>
                  )}

                  {(!app.status || app.status === "Pending") && (
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      ⏳ Pending
                    </span>
                  )}
                </div>

                {/* RESUME BUTTON */}
                {app.resume && (
                  <a
                    href={`https://alumni-network-platform-gem8.onrender.com/${app.resume}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    View Resume
                  </a>
                )}

              </div>
            ))}

          </div>
        )}
      </div>

    </div>
  );
}

export default StudentDashboard;
