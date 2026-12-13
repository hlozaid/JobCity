
const User = require("../models/User");
const cloudinary = require("../config/cloudinary");

// @desc Get logged-in user's profile
// @route GET /api/profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      user,
    });
  } catch (error) {
    console.error("Get Profile Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch profile",
    });
  }
};

// @desc Update logged-in user's profile
// @route PUT /api/profile
const updateProfile = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "phone",
      "location",
      "bio",
      "skills",
      "education",
      "experience",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (
      updates.skills !== undefined &&
      (!Array.isArray(updates.skills) ||
        !updates.skills.every((skill) => typeof skill === "string"))
    ) {
      return res.status(400).json({
        success: false,
        message: "Skills must be an array of strings",
      });
    }

    if (
      updates.name !== undefined &&
      (typeof updates.name !== "string" || !updates.name.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Name cannot be empty",
      });
    }

    for (const field of [
      "name",
      "phone",
      "location",
      "bio",
      "education",
      "experience",
    ]) {
      if (updates[field] !== undefined) {
        if (typeof updates[field] !== "string") {
          return res.status(400).json({
            success: false,
            message: `${field} must be a string`,
          });
        }

        updates[field] = updates[field].trim();
      }
    }

    if (updates.skills !== undefined) {
      updates.skills = updates.skills
        .map((skill) => skill.trim())
        .filter(Boolean);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Update Profile Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update profile",
    });
  }
};

// @desc Upload profile picture
// @route POST /api/profile-picture/upload
const uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image.",
      });
    }

    const imageData = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const uploadResult = await cloudinary.uploader.upload(imageData, {
      folder: "jobcity/profile-pictures",
      resource_type: "image",
    });

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          profilePicture: uploadResult.secure_url,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile picture uploaded successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Profile Picture Upload Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Profile picture upload failed.",
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadProfilePicture,
};
