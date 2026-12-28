
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  BriefcaseBusiness,
  MapPin,
  IndianRupee,
  Clock,
  CalendarDays,
  ArrowLeft,
  Building2,
  Send,
  FileText,
  Upload,
  X,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function JobDetails() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();

  const [job, setJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");

  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/jobs/${id}`);
        setJob(response.data.job);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load job details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];

    setError("");
    setMessage("");

    if (!file) {
      setResume(null);
      return;
    }

    const isPDF =
      file.type === "application/pdf" &&
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPDF) {
      setResume(null);
      e.target.value = "";
      setError("Please select a valid PDF resume.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setResume(null);
      e.target.value = "";
      setError("Resume size must be less than 5 MB.");
      return;
    }

    setResume(file);
  };

  const handleApply = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!isAuthenticated) {
      setError("Please login as a Job Seeker before applying.");
      return;
    }

    if (user?.role !== "jobseeker") {
      setError("Only Job Seekers can apply for jobs.");
      return;
    }

    if (!resume) {
      setError("Please select your PDF resume.");
      return;
    }

    try {
      setApplying(true);

      const formData = new FormData();

      formData.append("jobId", id);
      formData.append("resume", resume);
      formData.append("coverLetter", coverLetter);

      const response = await api.post(
        "/applications/apply",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setMessage(
        response.data.message || "Application submitted successfully!"
      );

      setResume(null);
      setCoverLetter("");

      const fileInput = document.getElementById("resume");

      if (fileInput) {
        fileInput.value = "";
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit application. Please try again."
      );
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent mx-auto" />
          <p className="text-gray-500 mt-4 text-sm sm:text-base">
            Loading job details...
          </p>
        </div>
      </div>
    );
  }

  if (error && !job) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          Job Not Found
        </h2>

        <p className="text-red-600 mt-3 text-sm sm:text-base">{error}</p>

        <Link
          to="/jobs"
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm sm:text-base"
        >
          Back to Jobs
        </Link>
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-7 sm:py-10 lg:py-14 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back Button */}
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 mb-5 sm:mb-8 text-sm sm:text-base"
        >
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-7 lg:gap-8">

          {/* Job Information */}
          <div className="lg:col-span-2 space-y-5 sm:space-y-7">

            {/* Job Header */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm">

              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">

                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                  <BriefcaseBusiness
                    size={26}
                    className="text-blue-600 sm:w-8 sm:h-8"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 break-words leading-tight">
                    {job.title}
                  </h1>

                  <p className="text-gray-600 mt-2 flex items-center gap-2 text-sm sm:text-base break-words">
                    <Building2 size={17} className="shrink-0" />
                    {job.company}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium">
                      {job.jobType}
                    </span>

                    <span className="bg-purple-50 text-purple-700 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium">
                      {job.experienceLevel}
                    </span>
                  </div>
                </div>

              </div>

              {/* Job Information Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mt-6 sm:mt-8 pt-5 sm:pt-7 border-t border-gray-100">

                <div className="flex items-center gap-3 min-w-0">
                  <MapPin className="text-blue-600 shrink-0" size={20} />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Location</p>
                    <p className="font-medium text-gray-800 text-sm sm:text-base break-words">
                      {job.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  <IndianRupee className="text-blue-600 shrink-0" size={20} />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Salary</p>
                    <p className="font-medium text-gray-800 text-sm sm:text-base">
                      ₹{Number(job.salary).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  <Clock className="text-blue-600 shrink-0" size={20} />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Experience</p>
                    <p className="font-medium text-gray-800 text-sm sm:text-base">
                      {job.experienceLevel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  <CalendarDays className="text-blue-600 shrink-0" size={20} />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Posted On</p>
                    <p className="font-medium text-gray-800 text-sm sm:text-base">
                      {job.createdAt
                        ? new Date(job.createdAt).toLocaleDateString("en-IN")
                        : "Recently"}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Description */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-5">
                Job Description
              </h2>

              <p className="text-gray-600 text-sm sm:text-base leading-7 sm:leading-8 whitespace-pre-line break-words">
                {job.description}
              </p>
            </div>

            {/* Skills */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-5">
                Required Skills
              </h2>

              {job.skills?.length > 0 ? (
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-50 text-blue-700 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium break-words"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm sm:text-base">
                  No specific skills listed.
                </p>
              )}
            </div>

          </div>

          {/* Apply Form */}
          <div className="min-w-0">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 lg:p-7 shadow-sm lg:sticky lg:top-28">

              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                Apply for this Job
              </h2>

              <p className="text-gray-500 text-xs sm:text-sm mt-2 mb-5 sm:mb-6">
                Upload your PDF resume and submit your application.
              </p>

              {!isAuthenticated ? (
                <div className="bg-blue-50 rounded-xl p-4 sm:p-5">
                  <p className="text-gray-700 text-sm mb-4">
                    Please login with your Job Seeker account to apply.
                  </p>

                  <Link
                    to="/login"
                    className="block text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-sm sm:text-base transition"
                  >
                    Login to Apply
                  </Link>
                </div>
              ) : user?.role !== "jobseeker" ? (
                <div className="bg-amber-50 text-amber-800 rounded-xl p-4 text-sm">
                  Recruiter accounts cannot apply for jobs.
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4 sm:space-y-5">

                  {/* PDF Resume Upload */}
                  <div>
                    <label
                      htmlFor="resume"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Upload Resume (PDF) *
                    </label>

                    <label
                      htmlFor="resume"
                      className="flex flex-col items-center justify-center w-full border-2 border-dashed border-gray-300 hover:border-blue-500 rounded-xl p-5 sm:p-6 cursor-pointer transition bg-gray-50 hover:bg-blue-50 text-center"
                    >
                      <Upload size={27} className="text-blue-600 mb-3" />

                      <span className="text-sm font-semibold text-gray-700">
                        Click to select your resume
                      </span>

                      <span className="text-xs text-gray-400 mt-2">
                        PDF only · Maximum 5 MB
                      </span>

                      <input
                        id="resume"
                        name="resume"
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={handleResumeChange}
                        required
                        className="hidden"
                      />
                    </label>

                    {resume && (
                      <div className="flex items-center justify-between gap-3 mt-3 p-3 bg-green-50 border border-green-200 rounded-lg min-w-0">
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText
                            size={20}
                            className="text-green-600 shrink-0"
                          />

                          <div className="min-w-0">
                            <p className="text-sm text-green-800 font-medium truncate">
                              {resume.name}
                            </p>
                            <p className="text-xs text-green-600">
                              {(resume.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setResume(null);
                            document.getElementById("resume").value = "";
                          }}
                          className="text-red-500 hover:text-red-700 shrink-0"
                          title="Remove resume"
                        >
                          <X size={19} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Cover Letter */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Cover Letter
                    </label>

                    <textarea
                      rows={5}
                      placeholder="Tell the recruiter why you are suitable for this job..."
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      className="w-full min-w-0 border border-gray-300 rounded-xl px-3 sm:px-4 py-3 text-sm sm:text-base outline-none resize-y focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg break-words">
                      {error}
                    </p>
                  )}

                  {message && (
                    <p className="text-sm text-green-700 bg-green-50 p-3 rounded-lg break-words">
                      {message}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={applying}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-xl font-semibold text-sm sm:text-base transition"
                  >
                    <Send size={18} />
                    {applying ? "Uploading Resume..." : "Submit Application"}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default JobDetails;
