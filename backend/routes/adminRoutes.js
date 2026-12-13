
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const {
  getDashboardStats,

  getAllUsers,
  getUserDetails,
  deleteUser,

  getAllJobs,
  getJobDetails,
  deleteJob,

  getAllApplications,
  getApplicationDetails,
  deleteApplication,
  updateApplicationStatus,
} = require("../controllers/adminController");

// All routes require Admin authentication
router.use(protect, adminOnly);

// ==========================================
// ADMIN DASHBOARD
// ==========================================

router.get("/stats", getDashboardStats);

// ==========================================
// MANAGE USERS
// ==========================================

router.get("/users", getAllUsers);
router.get("/users/:id", getUserDetails);
router.delete("/users/:id", deleteUser);

// ==========================================
// MANAGE JOBS
// ==========================================

router.get("/jobs", getAllJobs);
router.get("/jobs/:id", getJobDetails);
router.delete("/jobs/:id", deleteJob);

// ==========================================
// MANAGE APPLICATIONS
// ==========================================

router.get("/applications", getAllApplications);
router.get("/applications/:id", getApplicationDetails);
router.put(
  "/applications/:id/status",
  updateApplicationStatus
);
router.delete("/applications/:id", deleteApplication);

module.exports = router;
