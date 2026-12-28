import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingJob, setEditingJob] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ================= FETCH =================
  const fetchStats = useCallback(async () => {
    try {
      const res = await axios.get(
        "https://alumni-network-platform-gem8.onrender.com/api/admin/dashboard",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  }, [token]);

  const fetchJobs = useCallback(async () => {
    try {
      const res = await axios.get(
        "https://alumni-network-platform-gem8.onrender.com/api/jobs",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  }, [token]);

  // ================= ACTIONS =================
  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job?")) return;

    try {
      await axios.delete(
        `https://alumni-network-platform-gem8.onrender.com/api/jobs/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchJobs();
    } catch {
      alert("Delete failed");
    }
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `https://alumni-network-platform-gem8.onrender.com/api/jobs/${editingJob._id}`,
        editingJob,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingJob(null);
      fetchJobs();
    } catch {
      alert("Update failed");
    }
  };

  // ================= LOAD =================
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchStats();
      await fetchJobs();
      setLoading(false);
    };
    load();
  }, [fetchStats, fetchJobs]);

  if (loading) {
    return (
      <div className="p-6 text-gray-500 text-center">
        Loading Admin Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard 🚀
      </h1>

      {/* NAVIGATION */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => navigate("/admin/users")}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Manage Users
        </button>

        <button
          onClick={() => navigate("/admin/applications")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Applications
        </button>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Users</p>
          <h2 className="text-2xl font-bold text-blue-600">
            {stats.totalUsers || 0}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Alumni</p>
          <h2 className="text-2xl font-bold text-green-600">
            {stats.totalAlumni || 0}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Jobs</p>
          <h2 className="text-2xl font-bold text-purple-600">
            {stats.totalJobs || 0}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-500">Applications</p>
          <h2 className="text-2xl font-bold text-red-600">
            {stats.totalApplications || 0}
          </h2>
        </div>

      </div>

      {/* JOB MANAGEMENT */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Jobs Management
        </h2>

        {/* EDIT */}
        {editingJob && (
          <div className="mb-4 p-4 bg-gray-50 border rounded-lg">
            <input
              className="border p-2 mr-2 rounded"
              value={editingJob.title}
              onChange={(e) =>
                setEditingJob({ ...editingJob, title: e.target.value })
              }
            />

            <input
              className="border p-2 mr-2 rounded"
              value={editingJob.company}
              onChange={(e) =>
                setEditingJob({ ...editingJob, company: e.target.value })
              }
            />

            <button
              onClick={handleUpdate}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Save
            </button>
          </div>
        )}

        {/* JOB LIST */}
        {jobs.length === 0 ? (
          <p className="text-gray-500">No jobs found</p>
        ) : (
          <div className="space-y-3">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50"
              >
                <div>
                  <p className="font-semibold">{job.title}</p>
                  <p className="text-sm text-gray-500">
                    {job.company}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingJob(job)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteJob(job._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default AdminDashboard;