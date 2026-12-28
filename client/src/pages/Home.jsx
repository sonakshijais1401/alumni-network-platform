import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [jobs, setJobs] = useState([]);

  // 🔥 FETCH REAL JOBS
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(
          "https://alumni-network-platform-gem8.onrender.com/api/jobs",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        setJobs(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchJobs();
  }, []);

  // 🔥 FEATURED ALUMNI DATA
  const featuredAlumni = [
    {
      name: "Priyanka Loura",
      role: "Software Engineer",
      company: "Microsoft",
      image: "/images/priyanka_loura.jpg",
      linkedin: "https://www.linkedin.com/in/priyankaloura/",
    },
    {
      name: "Ayushi Arora",
      role: "Software Engineer",
      company: "Google",
      image: "/images/ayushi_arora.jpg",
      linkedin: "https://www.linkedin.com/in/ayushi-arora-a859b022a/",
    },
    {
      name: "Urvi Goel",
      role: "Software Engineer - II",
      company: "Microsoft",
      image: "/images/urvi_goel.jpg",
      linkedin: "https://www.linkedin.com/in/urvi-goel/",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Connect with Your Alumni Network
        </h1>

        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Discover opportunities, connect with alumni, and grow your career.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/alumni"
            className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200"
          >
            Explore Alumni
          </Link>

          <Link
            to="/jobs"
            className="bg-black px-6 py-2 rounded-lg hover:bg-gray-800"
          >
            View Jobs
          </Link>

          {!user && (
            <Link
              to="/login"
              className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6 md:px-16 py-12">
        {[
          { title: "Alumni", value: "500+" },
          { title: "Jobs Posted", value: "120+" },
          { title: "Companies", value: "80+" },
          { title: "Connections", value: "1K+" },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-6 text-center hover:scale-105 transition"
          >
            <h2 className="text-2xl font-bold text-blue-600">
              {item.value}
            </h2>
            <p className="text-gray-600">{item.title}</p>
          </div>
        ))}
      </div>

      {/* FEATURED ALUMNI */}
      <div className="px-6 md:px-16 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Featured Alumni
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredAlumni.map((alumni, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition text-center"
            >
              <img
                src={alumni.image}
                alt={alumni.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-blue-100"
              />

              <h3 className="text-xl font-semibold">
                {alumni.name}
              </h3>

              <p className="text-gray-500">
                {alumni.role} @ {alumni.company}
              </p>

              <a
                href={alumni.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                View Profile
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 REAL JOBS SECTION */}
      <div className="bg-gray-100 px-6 md:px-16 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Latest Opportunities
        </h2>

        {jobs.length === 0 ? (
          <p className="text-center text-gray-500">
            No jobs available
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {jobs.slice(0, 3).map((job) => (
              <div
                key={job._id}
                className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition"
              >
                {/* LOGO + TITLE */}
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={
                      job.logo ||
                      "https://via.placeholder.com/50"
                    }
                    alt="logo"
                    className="w-12 h-12 object-contain"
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
                <p className="text-sm text-gray-500">
                  📍 {job.location || "Remote"}
                </p>

                {/* DESCRIPTION */}
                <p className="text-sm text-gray-600 mt-2">
                  {job.description?.slice(0, 60)}...
                </p>

                {/* BUTTON */}
                <Link
                  to="/jobs"
                  className="block mt-4 text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                  View Job
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-8">
          <Link
            to="/jobs"
            className="text-blue-600 font-semibold hover:underline"
          >
            View All Jobs →
          </Link>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-16 bg-indigo-700 text-white">
        <h2 className="text-3xl font-bold mb-4">
          Join Our Alumni Network Today
        </h2>

        <p className="mb-6">
          Build connections and unlock opportunities
        </p>

        {!user && (
          <Link
            to="/login"
            className="bg-white text-indigo-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200"
          >
            Get Started
          </Link>
        )}
      </div>

      {/* FOOTER */}
      <div className="bg-black text-white text-center py-4">
        <p>© 2026 Alumni Network Platform</p>
      </div>
    </div>
  );
};

export default Home;