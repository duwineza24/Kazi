const express = require("express");
const {
  createApplication,
  getApplications,
  getApplicationsByJob,
  getMyApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", createApplication);

router.get("/", getApplications);

router.get("/employer/job/applications/:jobId", getApplicationsByJob);
router.get("/my", authMiddleware, getMyApplications);

router.put("/update/:applicationId", updateApplicationStatus);

module.exports = router;
