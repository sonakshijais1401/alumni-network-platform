import React, { useState } from "react";
import axios from "axios";

const PostJob = () => {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [logo, setLogo] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      setLoading(true);
      setMessage("");

      await axios.post(
        "https://alumni-network-platform-gem8.onrender.com/api/jobs",
        {
          title,
          company,
          description,
          location,
          logo, // optional (auto handled in backend)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("✅ Job posted successfully!");

      // Clear form
      setTitle("");
      setCompany("");
      setDescription("");
      setLocation("");
      setLogo("");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "❌ Failed to post job"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      {/* CARD */}
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg">

        <h2 className="text-2xl font-bold mb-6 text-center">
          🚀 Post a Job
        </h2>

        {/* MESSAGE */}
        {message && (
          <div className="mb-4 text-center text-sm text-blue-600">
            {message}
          </div>
        )}

        <form onSubmit={submitHandler} className="space-y-4">

          {/* TITLE */}
          <input
            type="text"
            placeholder="Job Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          {/* COMPANY */}
          <input
            type="text"
            placeholder="Company Name (e.g. Google)"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          {/* LOCATION */}
          <input
            type="text"
            placeholder="Location (e.g. Remote / Delhi)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          {/* LOGO URL */}
          <input
            type="text"
            placeholder="Company Logo URL (optional)"
            value={logo}
            onChange={(e) => setLogo(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          {/* DESCRIPTION */}
          <textarea
            placeholder="Job Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows="4"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-lg text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Posting..." : "Post Job"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default PostJob;
