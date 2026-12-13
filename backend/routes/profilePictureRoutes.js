
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const profileUpload = require("../middleware/profileUploadMiddleware");

const {
  uploadProfilePicture,
} = require("../controllers/profilePictureController");

// Upload Profile Picture
router.post(
  "/upload",
  protect,
  profileUpload.single("profilePicture"),
  uploadProfilePicture
);

module.exports = router;
