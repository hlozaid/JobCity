const Application = require("../models/Application");
const Job = require("../models/Job");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

const Notification = require("../models/Notification");

// 1. Apply For A Job

const applyForJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;

    // Check required fields
    if (!jobId || !req.file) {
      return res.status(400).json({
        success: false,
        message: "Job ID and PDF resume are required",
      });
    }

    // Check job exists
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // Only jobseekers can apply
    if (req.user.role !== "jobseeker") {
      return res.status(403).json({
        success: false,
        message: "Only job seekers can apply for jobs",
      });
    }

    // Check duplicate application
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user._id,
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job",
      });
    }

    // Upload PDF to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "jobcity/resumes",
          resource_type: "raw",
          public_id: `${Date.now()}-${req.user._id}`,
          format: "pdf",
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

    // Save application in MongoDB
    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      resume: uploadResult.secure_url,
      coverLetter: coverLetter || "",
    });

    // Create notifications for jobseeker and recruiter
    try {
      await Notification.insertMany([
        {
          recipient: req.user._id,
          sender: req.user._id,
          message: `Your application for ${job.title} at ${job.company} has been submitted successfully.`,
          type: "application_submitted",
          relatedJob: job._id,
          relatedApplication: application._id,
        },
        {
          recipient: job.postedBy,
          sender: req.user._id,
          message: `A new application has been received for ${job.title}.`,
          type: "new_application",
          relatedJob: job._id,
          relatedApplication: application._id,
        },
      ]);
    } catch (notificationError) {
      console.error("Notification creation failed:", notificationError.message);
    }

    res.status(201).json({
      success: true,
      message: "Job application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 2. Get My Applications
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      applicant: req.user._id,
    })
      .populate("job")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalApplications: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 3. Get Applications For Recruiter's Job
const getJobApplications = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    if (req.user.role !== "recruiter") {
      return res.status(403).json({
        success: false,
        message: "Only recruiters can view job applications",
      });
    }

    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to view these applications",
      });
    }

    const applications = await Application.find({
      job: req.params.jobId,
    })
      .populate("applicant", "name email phone skills")
      .populate("job", "title company")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalApplications: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 4. Update Application Status
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["Pending", "Accepted", "Rejected"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status",
      });
    }

    const application = await Application.findById(
      req.params.applicationId,
    ).populate("job");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    if (req.user.role !== "recruiter") {
      return res.status(403).json({
        success: false,
        message: "Only recruiters can update application status",
      });
    }

    if (application.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this application",
      });
    }

    application.status = status;

    await application.save();

    // Notify jobseeker about application status
    if (status === "Accepted" || status === "Rejected") {
      try {
        await Notification.create({
          recipient: application.applicant,
          sender: req.user._id,
          message:
            status === "Accepted"
              ? `Congratulations! Your application for ${application.job.title} has been accepted.`
              : `Your application for ${application.job.title} has been rejected.`,
          type:
            status === "Accepted"
              ? "application_accepted"
              : "application_rejected",
          relatedJob: application.job._id,
          relatedApplication: application._id,
        });
      } catch (notificationError) {
        console.error("Status notification failed:", notificationError.message);
      }
    }

    res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
};
