import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // 🔥 Active link style
  const linkStyle = (path) =>
    location.pathname === path
      ? "text-blue-400 font-semibold"
      : "hover:text-gray-300";

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md flex justify-between items-center">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-6">

        {/* LOGO */}
        <h1
          onClick={() => navigate("/")}
          className="text-xl font-bold text-blue-400 cursor-pointer"
        >
          Alumni Network
        </h1>

        {/* COMMON */}
        <Link to="/" className={linkStyle("/")}>
          Home
        </Link>

        {/* 🎓 STUDENT */}
        {user && user.role === "student" && (
          <>
            <Link to="/dashboard" className={linkStyle("/dashboard")}>
              Dashboard
            </Link>

            <Link to="/jobs" className={linkStyle("/jobs")}>
              Jobs
            </Link>

            <Link to="/alumni" className={linkStyle("/alumni")}>
              Alumni
            </Link>
          </>
        )}

        {/* 🎯 ALUMNI */}
        {user && user.role === "alumni" && (
          <>
            <Link
              to="/alumni/dashboard"
              className={linkStyle("/alumni/dashboard")}
            >
              Dashboard
            </Link>

            <Link to="/post-job" className={linkStyle("/post-job")}>
              Post Job
            </Link>
          </>
        )}

        {/* 🧑‍💼 ADMIN */}
        {user && user.role === "admin" && (
          <>
            <Link
              to="/admin/dashboard"
              className={linkStyle("/admin/dashboard")}
            >
              Dashboard
            </Link>

            <Link
              to="/admin/users"
              className={linkStyle("/admin/users")}
            >
              Users
            </Link>

            <Link
              to="/admin/applications"
              className={linkStyle("/admin/applications")}
            >
              Applications
            </Link>
          </>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">

        {user ? (
          <>
            {/* USER NAME */}
            <span className="text-sm text-gray-300">
              👋 {user.name}
            </span>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-blue-500 px-4 py-1 rounded hover:bg-blue-600 transition"
          >
            Login
          </Link>
        )}

      </div>
    </nav>
  );
};

export default Navbar;