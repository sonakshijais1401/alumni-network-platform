import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loadingId, setLoadingId] = useState(null);

  // ✅ Fetch users
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "https://alumni-network-platform-gem8.onrender.com/api/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(res.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch users");
      setLoading(false);
    }
  };

  // ✅ Approve alumni
  const approveUser = async (id) => {
    try {
      const token = localStorage.getItem("token");
      setLoadingId(id);

      await axios.put(
        `https://alumni-network-platform-gem8.onrender.com/api/admin/approve/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchUsers();
    } catch (err) {
      alert("Approval failed");
    } finally {
      setLoadingId(null);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Filter pending alumni
  const pendingAlumni = users.filter(
    (user) => user.role === "alumni" && user.isVerified === false
  );

  if (loading)
    return (
      <div className="p-6 text-center text-gray-500">
        Loading users...
      </div>
    );

  if (error)
    return (
      <div className="p-6 text-center text-red-500">
        {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">
        Alumni Approval Panel
      </h1>

      {/* COUNT */}
      <p className="mb-4 text-gray-600">
        Pending Requests:{" "}
        <span className="font-semibold">
          {pendingAlumni.length}
        </span>
      </p>

      {/* EMPTY STATE */}
      {pendingAlumni.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <p className="text-gray-500">
            No pending alumni 🎉
          </p>
        </div>
      ) : (

        <div className="bg-white rounded-xl shadow overflow-hidden">

          {/* TABLE HEADER */}
          <div className="grid grid-cols-4 bg-gray-200 p-4 font-semibold text-gray-700">
            <p>Name</p>
            <p>Email</p>
            <p>Status</p>
            <p>Action</p>
          </div>

          {/* TABLE BODY */}
          {pendingAlumni.map((user) => (
            <div
              key={user._id}
              className="grid grid-cols-4 items-center p-4 border-b hover:bg-gray-50 transition"
            >
              {/* NAME */}
              <p className="font-medium">
                {user.name || "N/A"}
              </p>

              {/* EMAIL */}
              <p className="text-gray-600">
                {user.email}
              </p>

              {/* STATUS BADGE */}
              <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm w-fit">
                Pending
              </span>

              {/* APPROVE BUTTON */}
              <button
                onClick={() => approveUser(user._id)}
                disabled={loadingId === user._id}
                className={`px-4 py-1 rounded text-white transition ${
                  loadingId === user._id
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                {loadingId === user._id
                  ? "Approving..."
                  : "Approve"}
              </button>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default AdminUsers;

