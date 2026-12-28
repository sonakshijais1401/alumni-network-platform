import React, { useEffect, useState } from "react";
import axios from "axios";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [resumeFiles, setResumeFiles] = useState({});
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Fetch Jobs
  const fetchJobs = async () => {
    try {
      const res = await axios.get("https://alumni-network-platform-gem8.onrender.com/api/jobs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // ✅ Handle Resume
  const handleFileChange = (jobId, file) => {
    setResumeFiles((prev) => ({
      ...prev,
      [jobId]: file,
    }));
  };

  // ✅ Apply
  const handleApply = async (jobId) => {
    try {
      const file = resumeFiles[jobId];

      if (!file) {
        alert("Upload resume first");
        return;
      }

      const formData = new FormData();
      formData.append("resume", file);

      await axios.post(
        `https://alumni-network-platform-gem8.onrender.com/api/applications/${jobId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("🎉 Applied successfully");

      setResumeFiles((prev) => ({
        ...prev,
        [jobId]: null,
      }));

    } catch (error) {
      alert(error.response?.data?.message || "Error applying");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-center mb-8">
        🚀 Available Jobs
      </h2>

      {/* LOADING */}
      {loading ? (
        <p className="text-center text-gray-500">Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p className="text-center text-gray-500">No jobs available</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >

              {/* 🔥 HEADER WITH LOGO */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={job.logo || "https://via.placeholder.com/50"}
                  alt="logo"
                  className="w-12 h-12 object-contain rounded"
                />

                <div>
                  <h3 className="text-lg font-bold">{job.title}</h3>
                  <p className="text-gray-600">{job.company}</p>
                </div>
              </div>

              {/* DESCRIPTION */}
              <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                {job.description}
              </p>

              {/* LOCATION */}
              <p className="text-sm text-gray-500 mb-3">
                📍 {job.location || "Remote"}
              </p>

              {/* DATE */}
              <p className="text-xs text-gray-400 mb-4">
                Posted on: {new Date(job.createdAt).toLocaleDateString()}
              </p>

              {/* STUDENT APPLY SECTION */}
              {user?.role === "student" && (
                <>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) =>
                      handleFileChange(job._id, e.target.files[0])
                    }
                    className="mb-3 text-sm"
                  />

                  <button
                    onClick={() => handleApply(job._id)}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Apply Now
                  </button>
                </>
              )}

            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default Jobs;
