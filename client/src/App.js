import { BrowserRouter, Routes, Route } from "react-router-dom";

// 🌟 PUBLIC PAGES
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// 🧑‍💼 ADMIN PAGES
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminApplications from "./pages/AdminApplications";

// 🎓 STUDENT PAGES
import StudentDashboard from "./components/StudentDashboard";
import Jobs from "./pages/Jobs";
import AlumniList from "./pages/AlumniList";
import AlumniProfile from "./pages/AlumniProfile";

// 🎯 ALUMNI PAGES
import AlumniDashboard from "./pages/AlumniDashboard";
import PostJob from "./pages/PostJob";

// 🔧 COMPONENTS
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <BrowserRouter>

      {/* NAVBAR */}
      <Navbar />

      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= STUDENT ROUTES ================= */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute role="student">
              <StudentDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/jobs"
          element={
            <PrivateRoute role="student">
              <Jobs />
            </PrivateRoute>
          }
        />

        <Route
          path="/alumni"
          element={
            <PrivateRoute role="student">
              <AlumniList />
            </PrivateRoute>
          }
        />

        <Route
          path="/alumni/:id"
          element={
            <PrivateRoute role="student">
              <AlumniProfile />
            </PrivateRoute>
          }
        />

        {/* ================= ADMIN ROUTES ================= */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute role="admin">
              <AdminDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <PrivateRoute role="admin">
              <AdminUsers />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/applications"
          element={
            <PrivateRoute role="admin">
              <AdminApplications />
            </PrivateRoute>
          }
        />

        {/* ================= ALUMNI ROUTES ================= */}
        <Route
          path="/alumni/dashboard"
          element={
            <PrivateRoute role="alumni">
              <AlumniDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/post-job"
          element={
            <PrivateRoute role="alumni">
              <PostJob />
            </PrivateRoute>
          }
        />

        {/* ================= FALLBACK ================= */}
        <Route
          path="*"
          element={
            <div className="text-center mt-20 text-2xl font-bold">
              404 - Page Not Found
            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;