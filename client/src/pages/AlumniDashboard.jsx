import React, { useEffect, useState } from "react";
import axios from "axios";

const AlumniDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [jobs, setJobs] = useState([]);

  // ✅ Fetch jobs
  const fetchJobs = async () => {
    try {
      const res = await axios.get(
        "https://alumni-network-platform-gem8.onrender.com/api/jobs/my-jobs",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Jobs data:", res.data); // 🔍 DEBUG
      setJobs(res.data);

    } catch (err) {
      console.log("Error fetching jobs", err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // ✅ DELETE JOB
  const handleDelete = async (jobId) => {
    try {
      await axios.delete(
        `https://alumni-network-platform-gem8.onrender.com/api/jobs/${jobId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchJobs(); // refresh

    } catch (err) {
      alert("Error deleting job");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">
        Welcome, {user?.name} 👋
      </h1>

      {/* PROFILE */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-2">Your Profile</h2>

        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Company:</strong> {user?.company || "Not added"}</p>

        {user?.linkedin && (
          <a
            href={user.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            View LinkedIn
          </a>
        )}
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-xl font-bold">{jobs.length}</h2>
          <p className="text-gray-500">Jobs Posted</p>
        </div>

        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-xl font-bold">Active</h2>
          <p className="text-gray-500">Status</p>
        </div>
      </div>

      {/* JOBS */}
      <h2 className="text-2xl font-bold mb-4">
        Your Posted Jobs
      </h2>

      {jobs.length === 0 ? (
        <p className="text-gray-500">No jobs posted yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >

              {/* ✅ LOGO + TITLE */}
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={job.logo || "https://via.placeholder.com/50"}
                  alt="company logo"
                  className="w-12 h-12 object-contain rounded border"
                  onError={(e) => {
                    e.target.src =
                      "https://upload.wikimedia.org/wikipedia/commons/a/ac/No_image_available.svg";
                  }}
                />

                <div>
                  <h3 className="text-lg font-bold">
                    {job.title}
                  </h3>
                  <p className="text-gray-600">
                    {job.company}
                  </p>
                </div>
              </div>

              {/* LOCATION */}
              <p className="text-sm text-gray-500 mb-2">
                📍 {job.location || "Remote"}
              </p>

              {/* DESCRIPTION */}
              <p className="text-sm text-gray-600 mb-3">
                {job.description?.slice(0, 80)}...
              </p>

              {/* DATE */}
              <p className="text-xs text-gray-400 mb-4">
                Posted: {new Date(job.createdAt).toLocaleDateString()}
              </p>

              {/* DELETE BUTTON */}
              <button
                onClick={() => handleDelete(job._id)}
                className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
              >
                Delete Job
              </button>

            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default AlumniDashboard;