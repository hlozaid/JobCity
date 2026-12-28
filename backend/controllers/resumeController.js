
const Resume = require("../models/Resume");

// Get User Resume
const getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      user: req.user._id,
    });

    return res.status(200).json({
      success: true,
      resume,
    });
  } catch (error) {
    console.error("Get Resume Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch resume",
    });
  }
};

// Create or Update Resume
const saveResume = async (req, res) => {
  try {
    const resumeData = req.body;

    const resume = await Resume.findOneAndUpdate(
      { user: req.user._id },
      {
        $set: {
          personalInfo: resumeData.personalInfo || {},
          professionalSummary: resumeData.professionalSummary || "",
          skills: resumeData.skills || [],
          education: resumeData.education || [],
          experience: resumeData.experience || [],
          projects: resumeData.projects || [],
          certifications: resumeData.certifications || [],
        },
        $setOnInsert: {
          user: req.user._id,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Resume saved successfully",
      resume,
    });
  } catch (error) {
    console.error("Save Resume Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save resume",
    });
  }
};

module.exports = {
  getResume,
  saveResume,
};
