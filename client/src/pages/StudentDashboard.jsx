import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentDashboard = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "https://alumni-network-platform-gem8.onrender.com/api/applications/my-applications",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setApplications(res.data);
      } catch (error) {
        console.error("Error fetching applications:", error);
      }
    };

    fetchApplications();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      {/* HEADER */}
      <h2 className="text-3xl font-bold mb-6">📌 My Applications</h2>

      {applications.length === 0 ? (
        <p className="text-gray-500">No applications yet</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {applications.map((app) => (
            <div
              key={app._id}
              className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition"
            >
              {/* TOP SECTION */}
              <div className="flex items-center gap-4">

                {/* LOGO */}
                <img
                  src={
                    app.job?.logo
                      ? app.job.logo
                      : "https://via.placeholder.com/60"
                  }
                  alt="company logo"
                  className="w-14 h-14 object-contain border rounded-md p-1 bg-white"
                />

                {/* JOB INFO */}
                <div>
                  <h3 className="text-lg font-bold">
                    {app.job?.title || "Job removed"}
                  </h3>

                  <p className="text-gray-600">
                    {app.job?.company || "N/A"}
                  </p>
                </div>
              </div>

              {/* DETAILS */}
              <div className="mt-4 text-sm text-gray-500 space-y-1">
                <p>📍 {app.job?.location || "Remote"}</p>

                <p>
                  📅 Applied on:{" "}
                  {new Date(app.createdAt).toLocaleDateString()}
                </p>
              </div>

              {/* STATUS */}
              <div className="mt-4">
                {app.status === "Approved" && (
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                    ✅ Approved
                  </span>
                )}

                {app.status === "Rejected" && (
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                    ❌ Rejected
                  </span>
                )}

                {(!app.status || app.status === "Pending") && (
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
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
                  className="inline-block mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  View Resume
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;