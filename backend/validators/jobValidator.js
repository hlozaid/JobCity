
const { body, validationResult } = require("express-validator");

const jobValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Job title is required"),

  body("company")
    .trim()
    .notEmpty()
    .withMessage("Company name is required"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Job description is required"),

  body("location")
    .trim()
    .notEmpty()
    .withMessage("Job location is required"),

  body("salary")
    .isFloat({ min: 0 })
    .withMessage("Salary must be a valid non-negative number"),

  body("jobType")
    .isIn(["Full-time", "Part-time", "Internship", "Remote"])
    .withMessage("Invalid job type"),

  body("experienceLevel")
    .isIn(["Fresher", "Junior", "Mid-level", "Senior"])
    .withMessage("Invalid experience level"),

  body("skills")
    .optional()
    .isArray()
    .withMessage("Skills must be an array"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    next();
  },
];

module.exports = jobValidator;
