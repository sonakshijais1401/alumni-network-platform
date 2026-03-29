const Application = require("../models/Application");

/* ===============================
   STUDENT APPLY TO JOB
================================ */
exports.applyJob = async (req, res) => {
  try {

    const { jobId } = req.params;

    if (!req.file) {
      return res.status(400).json({
        message: "Resume file is required"
      });
    }

    const application = new Application({
      student: req.user.id,
      job: jobId,
      resume: req.file.path,
      status: "Pending"
    });

    await application.save();

    res.status(201).json({
      message: "Application submitted successfully",
      application
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Application failed"
    });
  }
};


/* ===============================
   STUDENT VIEW OWN APPLICATIONS
================================ */
exports.getMyApplications = async (req, res) => {
  try {

    const applications = await Application.find({
      student: req.user.id
    })
    // 🔥 ADD logo here
    .populate("job", "title company companyLogo location")
    .sort({ createdAt: -1 });

    res.json(applications);

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};


/* ===============================
   ADMIN VIEW ALL APPLICATIONS
================================ */
exports.getAllApplications = async (req, res) => {
  try {

    const applications = await Application.find()
      // 🔥 ADD logo here also
      .populate("job", "title company companyLogo location")
      .populate("student", "name email")
      .sort({ createdAt: -1 });

    res.json(applications);

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};


/* ===============================
   ADMIN UPDATE APPLICATION STATUS
================================ */
exports.updateApplicationStatus = async (req, res) => {
  try {

    const { status } = req.body;

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    application.status = status;

    await application.save();

    res.json({
      message: "Application status updated",
      application
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};