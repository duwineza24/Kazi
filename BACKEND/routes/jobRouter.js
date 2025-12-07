const express = require("express");
const router = express.Router();
const {
  createJob,
  getJob,
  getOneJob,
  getJobsByEmployer,
  deleteJob,
  updateJob,
} = require("../controllers/jobController");
const authMiddleware = require("../middleware/authMiddleware");
router.post("/", authMiddleware, createJob);
router.get("/", getJob);
router.get("/:id", getOneJob);
router.get("/job", getJobsByEmployer);
router.delete("/:id", deleteJob);
router.put("/:id", updateJob);

module.exports = router;
