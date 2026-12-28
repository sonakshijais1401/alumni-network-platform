import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function AlumniList() {
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlumni = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "https://alumni-network-platform-gem8.onrender.com/api/users/alumni",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAlumni(res.data);
      } catch (error) {
        console.log("Error fetching alumni:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlumni();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      <h2 className="text-3xl font-bold mb-6">
        Alumni Directory
      </h2>

      {loading ? (
        <p className="text-gray-500">Loading alumni...</p>
      ) : alumni.length === 0 ? (
        <p className="text-gray-500">No alumni found</p>
      ) : (
        <div className="grid gap-4">
          {alumni.map((a) => (
            <div
              key={a._id}
              className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition"
            >
              {/* NAME */}
              <h3 className="text-xl font-bold text-blue-600">
                <Link to={`/alumni/${a._id}`}>
                  {a.name}
                </Link>
              </h3>

              {/* DETAILS */}
              <p className="text-gray-600 mt-2">
                <strong>Email:</strong> {a.email}
              </p>

              <p className="text-gray-600">
                <strong>Company:</strong> {a.company || "Not specified"}
              </p>

              <p className="text-gray-600">
                <strong>Role:</strong> {a.role}
              </p>

              {/* ✅ LINKEDIN BUTTON */}
              {a.linkedin && (
                <a
                  href={a.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  View LinkedIn
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AlumniList;