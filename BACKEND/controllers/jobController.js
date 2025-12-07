const Job = require("../models/job");

const createJob = async (req, res) => {
  try {
    const { title, description, location, jobType } = req.body;

    // Employer ID comes from the authenticated user
    const employerId = req.user._id;

    const job = new Job({
      title,
      description,
      location,
      jobType,
      employerId,
    });

    await job.save();
    res.status(201).json({
      message: "created",
    });
  } catch (e) {
    // console.log(req.user._id);
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
const getJob = async (req, res) => {
  try {
    const job = await Job.find();
    res.status(200).json(job);
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
const getOneJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.status(200).json(job);
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};

const getJobsByEmployer = async (req, res) => {
  try {
    const { employerId } = req.query;

    if (!employerId) {
      return res.status(400).json({ message: "Employer ID is required" });
    }

    const jobs = await Job.find({ employerId }).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Talent deleted successfully" });
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};
const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, location, jobType } = req.body;
    await Job.findByIdAndUpdate(id, {
      title,
      description,
      location,
      jobType,
    });
    res.status(200).json({ message: "Talent updated successfully" });
  } catch (e) {
    res.status(500).json({ message: "Server error", error: e.message });
  }
};

module.exports = {
  createJob,
  getJob,
  getOneJob,
  getJobsByEmployer,
  deleteJob,
  updateJob,
};
