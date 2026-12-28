import React, { useEffect, useState } from "react";
import axios from "axios";

function JobList({ jobs, role }) {
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  // ================= FETCH APPLIED JOBS =================
  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "https://alumni-network-platform-gem8.onrender.com/api/applications/my-applications",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const appliedJobIds = res.data.map((app) => app.job?._id);
        setAppliedJobs(appliedJobIds);
      } catch (err) {
        console.log("Failed to fetch applied jobs", err);
      }
    };

    if (role === "student") {
      fetchAppliedJobs();
    }
  }, [role]);

  // ================= OPEN MODAL =================
  const handleApplyClick = (job) => {
    setSelectedJob(job);
  };

  // ================= SUBMIT APPLICATION =================
  const submitApplication = async () => {
    if (!resume) {
      alert("Please upload your resume");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("resume", resume);

      await axios.post(
        `https://alumni-network-platform-gem8.onrender.com/api/applications/${selectedJob._id}`, // ✅ FIXED HERE
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Application submitted successfully");

      setAppliedJobs((prev) => [...prev, selectedJob._id]);
      setSelectedJob(null);
      setResume(null);

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Application failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {jobs.length === 0 && (
        <p className="text-gray-500">No jobs available</p>
      )}

      {/* JOB LIST */}
      <div className="grid gap-4">
        {jobs.map((job) => {
          const isApplied = appliedJobs.includes(job._id);

          return (
            <div
              key={job._id}
              className="bg-white shadow-md rounded-xl p-5 border hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-gray-800">
                {job.title}
              </h3>

              <p className="text-gray-600 font-medium">
                {job.company}
              </p>

              <p className="text-sm text-gray-500">
                {job.location || "Location not specified"}
              </p>

              {role === "student" && (
                <button
                  onClick={() => handleApplyClick(job)}
                  disabled={isApplied}
                  className={`mt-4 px-4 py-2 rounded-lg text-white transition ${
                    isApplied
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-500 hover:bg-blue-600"
                  }`}
                >
                  {isApplied ? "Applied ✅" : "Apply Now"}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* ================= MODAL ================= */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-6 w-[400px] shadow-lg">

            <h3 className="text-xl font-bold mb-4">
              Apply for {selectedJob.title}
            </h3>

            {/* FILE INPUT */}
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResume(e.target.files[0])}
              className="mb-4 w-full border p-2 rounded"
            />

            {/* BUTTONS */}
            <div className="flex justify-end gap-3">

              <button
                onClick={() => {
                  setSelectedJob(null);
                  setResume(null);
                }}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>

              <button
                onClick={submitApplication}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobList;



