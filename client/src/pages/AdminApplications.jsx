import { useEffect, useState } from "react";
import axios from "axios";

function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const token = localStorage.getItem("token");

  const fetchApplications = async () => {
    try {
      const res = await axios.get(
        "https://alumni-network-platform-gem8.onrender.com/api/applications",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setApplications(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `https://alumni-network-platform-gem8.onrender.com/api/applications/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchApplications();
    } catch (error) {
      console.log(error);
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Approved") return "bg-green-100 text-green-700";
    if (status === "Rejected") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">

      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-8 text-gray-800">
        Applications Dashboard
      </h1>

      {applications.length === 0 ? (
        <p className="text-gray-500">No applications yet</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {applications.map((app) => (
            <div
              key={app._id}
              className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >

              {/* TOP SECTION */}
              <div className="flex justify-between items-start mb-4">

                <div>
                  <h2 className="text-md font-semibold text-gray-800">
                    {app.job?.title}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {app.job?.company}
                  </p>
                </div>

                <span
                  className={`text-xs px-3 py-1 rounded-full ${getStatusStyle(app.status)}`}
                >
                  {app.status || "Pending"}
                </span>

              </div>

              {/* STUDENT INFO */}
              <div className="mb-3">
                <p className="text-sm font-medium text-gray-700">
                  {app.student?.name}
                </p>
                <p className="text-xs text-gray-500">
                  {app.student?.email}
                </p>
              </div>

              {/* DATE */}
              <p className="text-xs text-gray-400 mb-4">
                Applied on{" "}
                {new Date(app.createdAt).toLocaleDateString()}
              </p>

              {/* RESUME BUTTON */}
              <a
                href={`https://alumni-network-platform-gem8.onrender.com/${app.resume}`}
                target="_blank"
                rel="noreferrer"
                className="block text-center text-sm bg-blue-50 text-blue-600 py-1.5 rounded-md hover:bg-blue-100 mb-4"
              >
                View Resume
              </a>

              {/* ACTION BUTTONS */}
              <div className="flex gap-2">

                <button
                  onClick={() => updateStatus(app._id, "Approved")}
                  className="flex-1 text-sm bg-green-500 text-white py-1.5 rounded-md hover:bg-green-600"
                >
                  Approve
                </button>

                <button
                  onClick={() => updateStatus(app._id, "Rejected")}
                  className="flex-1 text-sm bg-red-500 text-white py-1.5 rounded-md hover:bg-red-600"
                >
                  Reject
                </button>

              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default AdminApplications;