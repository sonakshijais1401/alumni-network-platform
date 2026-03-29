const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");
const Job = require("../models/Job");

/* ==========================
   GET ALL JOBS (ALL LOGGED-IN USERS)
========================== */
router.get("/", protect, async (req, res) => {
  try {
    const jobs = await Job.find()
      .sort({ createdAt: -1 })
      .populate("postedBy", "name email role");

    res.status(200).json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
});

/* ==========================
   GET MY JOBS (ALUMNI ONLY)
========================== */
router.get("/my-jobs", protect, async (req, res) => {
  try {
    if (req.user.role !== "alumni") {
      return res.status(403).json({
        message: "Only alumni can view their jobs",
      });
    }

    const jobs = await Job.find({ postedBy: req.user.id })
      .sort({ createdAt: -1 })
      .populate("postedBy", "name email");

    res.status(200).json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

/* ==========================
   POST JOB (ADMIN + ALUMNI)
========================== */
router.post("/", protect, async (req, res) => {
  try {
    const { title, company, description, location, logo } = req.body;

    // VALIDATION
    if (!title || !company || !description) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // ROLE CHECK
    if (req.user.role !== "alumni" && req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only alumni or admin can post jobs",
      });
    }

    // 🔥 AUTO LOGO (if not provided)
    const companyDomain = company.toLowerCase().replace(/\s+/g, "") + ".com";

    const job = new Job({
      title,
      company,
      description,
      location: location || "Remote",
      logo: logo || `https://logo.clearbit.com/${companyDomain}`,
      postedBy: req.user.id,
    });

    await job.save();

    res.status(201).json({
      message: "Job posted successfully",
      job,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

/* ==========================
   UPDATE JOB (ADMIN OR OWNER)
========================== */
router.put("/:id", protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // ALLOW ADMIN OR OWNER
    if (
      req.user.role !== "admin" &&
      job.postedBy.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedJob);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Update failed" });
  }
});

/* ==========================
   DELETE JOB (ADMIN OR OWNER)
========================== */
router.delete("/:id", protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // ALLOW ADMIN OR OWNER
    if (
      req.user.role !== "admin" &&
      job.postedBy.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await job.deleteOne();

    res.json({ message: "Job deleted successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;


