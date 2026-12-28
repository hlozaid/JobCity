
const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    personalInfo: {
      fullName: {
        type: String,
        trim: true,
        default: "",
      },
      email: {
        type: String,
        trim: true,
        lowercase: true,
        default: "",
      },
      phone: {
        type: String,
        trim: true,
        default: "",
      },
      location: {
        type: String,
        trim: true,
        default: "",
      },
      linkedIn: {
        type: String,
        trim: true,
        default: "",
      },
      github: {
        type: String,
        trim: true,
        default: "",
      },
      portfolio: {
        type: String,
        trim: true,
        default: "",
      },
    },

    professionalSummary: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    education: [
      {
        degree: { type: String, trim: true, default: "" },
        institution: { type: String, trim: true, default: "" },
        startYear: { type: String, trim: true, default: "" },
        endYear: { type: String, trim: true, default: "" },
        grade: { type: String, trim: true, default: "" },
        description: { type: String, trim: true, default: "" },
      },
    ],

    experience: [
      {
        jobTitle: { type: String, trim: true, default: "" },
        company: { type: String, trim: true, default: "" },
        location: { type: String, trim: true, default: "" },
        startDate: { type: String, trim: true, default: "" },
        endDate: { type: String, trim: true, default: "" },
        currentlyWorking: { type: Boolean, default: false },
        description: { type: String, trim: true, default: "" },
      },
    ],

    projects: [
      {
        title: { type: String, trim: true, default: "" },
        technologies: [{ type: String, trim: true }],
        projectLink: { type: String, trim: true, default: "" },
        description: { type: String, trim: true, default: "" },
      },
    ],

    certifications: [
      {
        name: { type: String, trim: true, default: "" },
        organization: { type: String, trim: true, default: "" },
        year: { type: String, trim: true, default: "" },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Resume", resumeSchema);
