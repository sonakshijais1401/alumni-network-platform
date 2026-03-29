const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");

const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");

// =======================
// APPROVE ALUMNI
// =======================
router.put("/approve/:id", protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isVerified = true;
    await user.save();

    res.json({ message: "User approved successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


// =======================
// ADMIN DASHBOARD (DETAILED)
// =======================
router.get("/dashboard", protect, admin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalAlumni = await User.countDocuments({
      role: "alumni",
    });

    const pendingAlumni = await User.countDocuments({
      role: "alumni",
      isVerified: false,
    });

    const totalJobs = await Job.countDocuments();

    const totalApplications = await Application.countDocuments();

    res.json({
      totalUsers,
      totalAlumni,
      pendingAlumni,
      totalJobs,
      totalApplications,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


// =======================
// SIMPLE STATS (FOR CARDS UI)
// =======================
router.get("/stats", protect, admin, async (req, res) => {
  try {
    const users = await User.countDocuments();
    const jobs = await Job.countDocuments();
    const applications = await Application.countDocuments();

    res.json({
      users,
      jobs,
      applications,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;


