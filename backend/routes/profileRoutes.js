
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const profileUpload = require("../middleware/profileUploadMiddleware");

const {
  getProfile,
  updateProfile,
  uploadProfilePicture,
} = require("../controllers/profileController");

// Get profile
router.get("/", protect, getProfile);

// Update profile
router.put("/", protect, updateProfile);

// Upload profile picture
router.post(
  "/profile-picture/upload",
  protect,
  profileUpload.single("profilePicture"),
  uploadProfilePicture
);

module.exports = router;
