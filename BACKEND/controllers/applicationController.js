const Job = require("../models/job");
const User = require("../models/user");
const Application = require("../models/application");

const createApplication = async (req, res) => {
  try {
    const { jobId, applicantId, message, resume } = req.body;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    const applicant = await User.findById(applicantId);
    if (!applicant) {
      return res.status(404).json({ message: "Applicant not found" });
    }

    const existing = await Application.findOne({ jobId, applicantId });
    if (existing) {
      return res
        .status(400)
        .json({ message: "You already applied for this job" });
    }

    const app = new Application({
      jobId,
      applicantId,
      message,
      resume,
    });

    await app.save();

    res.status(201).json({
      message: "Application submitted successfully",
      application: app,
    });
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};

const getApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("jobId", "title jobType location")
      .populate("applicantId", "name email");

    res.status(200).json({ applications });
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};

const getApplicationsByJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    const applications = await Application.find({ jobId })
      .populate("applicantId", "name email ")
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
const getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ applicantId: req.user._id })
      .populate("jobId", "title location jobType")
      .sort({ createdAt: -1 });

    res.status(200).json(apps);
  } catch (err) {
    console.error("Error fetching applications:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status, reply } = req.body;

    const application = await Application.findById(applicationId);
    if (!application)
      return res.status(404).json({ message: "Application not found" });

    application.status = status;
    if (reply) application.reply = reply;
    await application.save();

    res.status(200).json({ message: "Application updated", application });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationsByJob,
  getMyApplications,
  updateApplicationStatus,
};
