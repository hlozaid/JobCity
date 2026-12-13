const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");
const User = require("../models/User");

// Upload Profile Picture
const uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image",
      });
    }

    // Upload image to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "jobcity/profile-pictures",
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        },
      );

      streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
    });

    // Save image URL in MongoDB
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        profilePicture: uploadResult.secure_url,
      },
      {
        new: true,
        runValidators: true,
      },
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile picture uploaded successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("PROFILE PICTURE UPLOAD ERROR:", error);
    console.error("ERROR MESSAGE:", error.message);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to upload profile picture",
    });
  }
};

module.exports = {
  uploadProfilePicture,
};
