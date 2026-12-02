
const express = require("express");
const router = express.Router();

const {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const jobValidator = require("../validators/jobValidator");

// Public Routes
router.get("/", getAllJobs);
router.get("/:id", getJobById);

// Recruiter Only Routes
router.post(
  "/",
  protect,
  authorizeRoles("recruiter"),
  jobValidator,
  createJob
);

router.put(
  "/:id",
  protect,
  authorizeRoles("recruiter"),
  jobValidator,
  updateJob
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("recruiter"),
  deleteJob
);

module.exports = router;
