
const express = require("express");
const router = express.Router();

// Import Controller Functions
const {
  applyForJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");

// Import Middleware
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// 1. Apply For A Job with PDF Resume
router.post(
  "/apply",
  protect,
  upload.single("resume"),
  applyForJob
);

// 2. Get My Applications
router.get("/my-applications", protect, getMyApplications);

// 3. Get Applications For A Specific Job
router.get("/job/:jobId", protect, getJobApplications);

// 4. Update Application Status
router.put("/:applicationId/status", protect, updateApplicationStatus);

module.exports = router;
