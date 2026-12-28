import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function AlumniProfile() {

  const { id } = useParams();
  const [alumni, setAlumni] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {

    const fetchAlumni = async () => {
      try {

        const res = await axios.get(
          `https://alumni-network-platform-gem8.onrender.com/api/users/alumni/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAlumni(res.data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchAlumni();

  }, [id, token]);

  if (!alumni) {
    return <p style={{ padding: "20px" }}>Loading alumni profile...</p>;
  }

  return (
    <div style={{ padding: "30px" }}>

      <h2>Alumni Profile</h2>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "8px",
          maxWidth: "500px"
        }}
      >

        <h3>{alumni.name}</h3>

        <p>
          <strong>Email:</strong> {alumni.email}
        </p>

        <p>
          <strong>Company:</strong>{" "}
          {alumni.company ? alumni.company : "Not specified"}
        </p>

        <p>
          <strong>Job Role:</strong>{" "}
          {alumni.jobRole ? alumni.jobRole : "Not specified"}
        </p>

        <p>
          <strong>LinkedIn:</strong>{" "}
          {alumni.linkedin ? (
            <a
              href={alumni.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              View LinkedIn Profile
            </a>
          ) : (
            "Not provided"
          )}
        </p>

      </div>

      <br />

      <Link to="/dashboard">
        ← Back to Dashboard
      </Link>

    </div>
  );
}

export default AlumniProfile;