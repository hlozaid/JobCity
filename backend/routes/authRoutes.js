const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const {
  registerValidator,
  loginValidator,
} = require("../validators/authValidator");

const {
  authLimiter,
} = require("../middleware/rateLimiter");

// Register
router.post(
  "/register",
  authLimiter,
  registerValidator,
  registerUser
);

// Login
router.post(
  "/login",
  authLimiter,
  loginValidator,
  loginUser
);

// Get Profile
router.get("/profile", protect, getUserProfile);

// Update Profile
router.put("/profile", protect, updateUserProfile);

module.exports = router;