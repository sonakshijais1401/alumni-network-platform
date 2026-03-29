const express = require("express");
const router = express.Router();

const mongoose = require("mongoose");

const { protect, admin } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadResume");

const Application = require("../models/Application");
const Job = require("../models/Job");


/* ==========================
   STUDENT VIEW OWN APPLICATIONS
========================== */
router.get("/my-applications", protect, async (req, res) => {
  try {

    if (req.user.role !== "student") {
      return res.status(403).json({
        message: "Only students can view their applications"
      });
    }

    const applications = await Application.find({
      student: req.user.id
    })
      .populate("job", "title company companyLogo location")
      .sort({ createdAt: -1 });

    res.json(applications);

  } catch (error) {
    console.error("GET MY APPLICATIONS ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
});


/* ==========================
   ADMIN VIEW ALL APPLICATIONS
========================== */
router.get("/", protect, admin, async (req, res) => {
  try {

    const applications = await Application.find()
      .populate("job", "title company companyLogo location")
      .populate("student", "name email")
      .sort({ createdAt: -1 });

    res.json(applications);

  } catch (error) {
    console.error("GET ALL APPLICATIONS ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
});


/* ==========================
   STUDENT APPLY TO JOB
========================== */
router.post("/:jobId", protect, upload.single("resume"), async (req, res) => {
  try {

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    // ✅ role check
    if (req.user.role !== "student") {
      return res.status(403).json({
        message: "Only students can apply"
      });
    }

    // ✅ validate jobId
    if (!mongoose.Types.ObjectId.isValid(req.params.jobId)) {
      return res.status(400).json({
        message: "Invalid Job ID"
      });
    }

    // ✅ check job exists
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    // ✅ check resume
    if (!req.file) {
      return res.status(400).json({
        message: "Resume is required"
      });
    }

    // ✅ prevent duplicate apply
    const existingApplication = await Application.findOne({
      job: req.params.jobId,
      student: req.user.id
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied to this job"
      });
    }

    // ✅ create application
    const application = new Application({
      job: req.params.jobId,
      student: req.user.id,
      resume: req.file.path,
      status: "Pending"
    });

    await application.save();

    res.status(201).json({
      message: "Application submitted successfully",
      application
    });

  } catch (error) {
    console.error("APPLY JOB ERROR:", error);

    res.status(500).json({
      message: error.message
    });
  }
});


/* ==========================
   ADMIN UPDATE APPLICATION STATUS
========================== */
router.put("/:id/status", protect, admin, async (req, res) => {
  try {

    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid status value"
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    application.status = status;

    await application.save();

    res.json({
      message: "Application status updated successfully",
      application
    });

  } catch (error) {
    console.error("UPDATE STATUS ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
});


module.exports = router;

