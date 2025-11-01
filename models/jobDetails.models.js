const mongoose = require("mongoose");

const jobDetailsSchema = new mongoose.Schema(
  {
    jobTitle: {
      type: String,
      required: true,
    },
    companyName: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    salary: {
      type: Number,
      required: true,
      min: 0,
    },
    jobType: {
      type: String,
      enum: [
        "Full-time (On-site)",
        "Part-time (On-site)",
        " Full-time (Remote)",
        "Part-time (Remote)",
      ],
      default: "Full-time (On-site)",
      required: true,
    },
    jobDescription: {
      type: String,
      required: true,
    },
    requiredQualification: {
      type: [String],
      required: true,
    },
  },
  { timestamps: true }
);

const JobDetails = mongoose.model("JobDetails", jobDetailsSchema);
module.exports = JobDetails;
