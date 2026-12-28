
const express = require("express");
const router = express.Router();

const {
  getResume,
  saveResume,
} = require("../controllers/resumeController");

const protect = require("../middleware/authMiddleware");

// All Resume Routes Require Authentication
router.use(protect);

// Get Resume
router.get("/", getResume);

// Create or Update Resume
router.post("/", saveResume);

module.exports = router;
