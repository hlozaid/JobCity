const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");
const Notification = require("../models/Notification");

// ==========================================
// ADMIN DASHBOARD STATISTICS
// ==========================================

const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalJobseekers,
      totalRecruiters,
      totalJobs,
      totalApplications,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "jobseeker" }),
      User.countDocuments({ role: "recruiter" }),
      Job.countDocuments(),
      Application.countDocuments(),
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalJobseekers,
        totalRecruiters,
        totalJobs,
        totalApplications,
      },
    });
  } catch (error) {
    console.error("Admin Dashboard Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics",
    });
  }
};

// ==========================================
// MANAGE USERS
// ==========================================

// Get All Users with Search and Role Filter
const getAllUsers = async (req, res) => {
  try {
    const { search = "", role = "" } = req.query;

    const filter = { role: { $ne: "admin" } };

    if (role) {
      if (!["jobseeker", "recruiter"].includes(role)) {
        return res.status(400).json({
          success: false,
          message: "Invalid role filter",
        });
      }

      filter.role = role;
    }

    if (search.trim()) {
      const escapedSearch = search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { email: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const users = await User.find(filter)
      .select("-password -resetPasswordToken -resetPasswordExpire")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalUsers: users.length,
      users,
    });
  } catch (error) {
    console.error("Get All Users Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch users",
    });
  }
};

// Get Single User Details
const getUserDetails = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select(
      "-password -resetPasswordToken -resetPasswordExpire",
    );

    if (!user || user.role === "admin") {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Get User Details Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch user details",
    });
  }
};

// Delete User Account and Related Records
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user._id.toString() === id) {
      return res.status(400).json({
        success: false,
        message: "You cannot delete your own account",
      });
    }

    const user = await User.findById(id);

    if (!user || user.role === "admin") {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const jobs = await Job.find({ postedBy: id }).select("_id");
    const jobIds = jobs.map((job) => job._id);

    const applications = await Application.find({
      $or: [{ applicant: id }, { job: { $in: jobIds } }],
    }).select("_id");

    const applicationIds = applications.map((app) => app._id);

    await Application.deleteMany({
      $or: [{ applicant: id }, { job: { $in: jobIds } }],
    });

    await Job.deleteMany({ postedBy: id });

    await Notification.deleteMany({
      $or: [
        { recipient: id },
        { sender: id },
        { relatedJob: { $in: jobIds } },
        { relatedApplication: { $in: applicationIds } },
      ],
    });

    await User.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "User and related records deleted successfully",
    });
  } catch (error) {
    console.error("Delete User Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete user",
    });
  }
};

// ==========================================
// MANAGE JOBS
// ==========================================

// Get All Jobs with Search and Job Type Filter
const getAllJobs = async (req, res) => {
  try {
    const { search = "", jobType = "" } = req.query;

    const filter = {};

    if (jobType) {
      const allowedTypes = ["Full-time", "Part-time", "Internship", "Remote"];

      if (!allowedTypes.includes(jobType)) {
        return res.status(400).json({
          success: false,
          message: "Invalid job type filter",
        });
      }

      filter.jobType = jobType;
    }

    if (search.trim()) {
      const escapedSearch = search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { title: { $regex: escapedSearch, $options: "i" } },
        { company: { $regex: escapedSearch, $options: "i" } },
        { location: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const jobs = await Job.find(filter)
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalJobs: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("Get All Jobs Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch jobs",
    });
  }
};

// Get Single Job Details
const getJobDetails = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      "postedBy",
      "name email",
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    console.error("Get Job Details Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch job details",
    });
  }
};

// Delete Job and Related Applications
const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const applications = await Application.find({
      job: id,
    }).select("_id");

    const applicationIds = applications.map((app) => app._id);

    await Application.deleteMany({ job: id });

    await Notification.deleteMany({
      $or: [
        { relatedJob: id },
        { relatedApplication: { $in: applicationIds } },
      ],
    });

    await Job.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Job and related applications deleted successfully",
    });
  } catch (error) {
    console.error("Delete Job Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete job",
    });
  }
};

// ==========================================
// MANAGE APPLICATIONS
// ==========================================

// Get All Applications with Search and Status Filter
const getAllApplications = async (req, res) => {
  try {
    const { search = "", status = "" } = req.query;

    const filter = {};

    if (status) {
      const allowedStatuses = ["Pending", "Accepted", "Rejected"];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status filter",
        });
      }

      filter.status = status;
    }

    if (search.trim()) {
      const escapedSearch = search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      const matchingUsers = await User.find({
        $or: [
          { name: { $regex: escapedSearch, $options: "i" } },
          { email: { $regex: escapedSearch, $options: "i" } },
        ],
      }).select("_id");

      const matchingJobs = await Job.find({
        $or: [
          { title: { $regex: escapedSearch, $options: "i" } },
          { company: { $regex: escapedSearch, $options: "i" } },
        ],
      }).select("_id");

      const applicantIds = matchingUsers.map((user) => user._id);
      const jobIds = matchingJobs.map((job) => job._id);

      filter.$or = [
        { applicant: { $in: applicantIds } },
        { job: { $in: jobIds } },
      ];
    }

    const applications = await Application.find(filter)
      .populate("applicant", "name email profilePicture")
      .populate("job", "title company location jobType")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalApplications: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Get All Applications Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch applications",
    });
  }
};

// Get Single Application Details
const getApplicationDetails = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate("applicant", "name email profilePicture")
      .populate("job", "title company location salary jobType experienceLevel");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const result = application.toObject();

    if (result.job && result.job.postedBy) {
      const recruiter = await User.findById(result.job.postedBy).select(
        "name email",
      );

      result.job.postedBy = recruiter;
    }

    return res.status(200).json({
      success: true,
      application: result,
    });
  } catch (error) {
    console.error("Get Application Details Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch application details",
    });
  }
};

// Delete Application
const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    await Notification.deleteMany({
      relatedApplication: id,
    });

    await Application.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("Delete Application Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete application",
    });
  }
};

// Update Application Status (Admin)
const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["Pending", "Accepted", "Rejected"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status",
      });
    }

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    application.status = status;
    await application.save();

    // Notify applicant when application is accepted or rejected
    if (status === "Accepted" || status === "Rejected") {
      try {
        await Notification.create({
          recipient: application.applicant,
          sender: req.user._id,
          message:
            status === "Accepted"
              ? "Your job application has been accepted by the admin."
              : "Your job application has been rejected by the admin.",
          type:
            status === "Accepted"
              ? "application_accepted"
              : "application_rejected",
          relatedJob: application.job,
          relatedApplication: application._id,
        });
      } catch (notificationError) {
        console.error("Admin Status Notification Error:", notificationError);
      }
    }

    return res.status(200).json({
      success: true,
      message: `Application status updated to ${status}`,
      application,
    });
  } catch (error) {
    console.error("Admin Update Application Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update application status",
    });
  }
};

module.exports = {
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
};
