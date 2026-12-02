
const mongoose = require("mongoose");

// Application Schema
const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    resume: {
      type: String,
      required: true,
    },

    coverLetter: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

// Prevent Duplicate Applications
applicationSchema.index(
  { job: 1, applicant: 1 },
  { unique: true }
);

// Create Application Model
const Application = mongoose.model(
  "Application",
  applicationSchema
);

module.exports = Application;
