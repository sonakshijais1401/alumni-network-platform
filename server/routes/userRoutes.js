const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");
const User = require("../models/User");

// GET /api/users/me  (logged-in user)
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/users  (admin only)
router.get("/", protect, admin, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
// PUT /api/users/approve/:id  (admin only)
router.put("/approve/:id", protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isVerified = true;
    await user.save();

    res.json({ message: "Alumni approved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
// GET ALL ALUMNI
router.get("/alumni", protect, async (req, res) => {
  try {

    const alumni = await User.find({ role: "alumni" }).select(
      "name email company role"
    );

    res.json(alumni);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
// GET SINGLE ALUMNI PROFILE
router.get("/alumni/:id", protect, async (req, res) => {
  try {

    const alumni = await User.findById(req.params.id);

    if (!alumni) {
      return res.status(404).json({ message: "Alumni not found" });
    }

    res.json(alumni);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;




