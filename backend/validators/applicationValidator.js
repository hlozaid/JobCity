
const express = require("express");
const router = express.Router();

const {
  applyForJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const protect = require("../middleware/authMiddleware");
const applicationValidator = require("../validators/applicationValidator");

// Apply For Job
router.post(
  "/apply",
  protect,
  applicationValidator,
  applyForJob
);

// Job Seeker Applications
router.get(
  "/my-applications",
  protect,
  getMyApplications
);

// Recruiter Job Applications
router.get(
  "/job/:jobId",
  protect,
  getJobApplications
);

// Update Application Status
router.put(
  "/:applicationId/status",
  protect,
  updateApplicationStatus
);

module.exports = router;
