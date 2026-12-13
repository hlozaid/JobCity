
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  changePassword,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const {
  registerValidator,
  loginValidator,
} = require("../validators/authValidator");

const { authLimiter } = require("../middleware/rateLimiter");

// Register
router.post("/register", authLimiter, registerValidator, registerUser);

// Login
router.post("/login", authLimiter, loginValidator, loginUser);

// Forgot Password
router.post("/forgot-password", authLimiter, forgotPassword);

// Reset Password
router.post("/reset-password/:token", authLimiter, resetPassword);

// Get Profile
router.get("/profile", protect, getUserProfile);

// Update Profile
router.put("/profile", protect, updateUserProfile);

// Change Password
router.put("/change-password", protect, authLimiter, changePassword);

module.exports = router;
