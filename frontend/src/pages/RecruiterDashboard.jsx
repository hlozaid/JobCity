import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  MapPin,
  IndianRupee,
  RefreshCw,
  Users,
  FileText,
  ExternalLink,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function RecruiterDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [expandedJob, setExpandedJob] = useState(null);
  const [applications, setApplications] = useState({});
  const [applicationLoading, setApplicationLoading] = useState({});
  const [updatingApplication, setUpdatingApplication] = useState(null);

  // Support both _id and id in the logged-in user object
  const currentUserId = user?._id || user?.id;

  // Convert MongoDB ObjectId / string IDs into comparable strings
  const normalizeId = (id) => {
    if (!id) return "";

    if (typeof id === "object") {
      return String(id._id || id.id || "");
    }

    return String(id);
  };

  // Fetch all jobs and filter jobs posted by the logged-in recruiter
  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/jobs");

      const allJobs = Array.isArray(response.data.jobs)
        ? response.data.jobs
        : [];

      const loggedInRecruiterId = normalizeId(currentUserId);

      console.log("Logged-in Recruiter ID:", loggedInRecruiterId);
      console.log("Total Jobs From API:", allJobs.length);

      const myJobs = allJobs.filter((job) => {
        const recruiterId = normalizeId(job.postedBy);

        return recruiterId === loggedInRecruiterId;
      });

      console.log("My Posted Jobs:", myJobs);

      setJobs(myJobs);
    } catch (err) {
      console.error("Fetch Jobs Error:", err);

      setError(
        err.response?.data?.message || "Unable to load your jobs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUserId) {
      fetchJobs();
    } else {
      setLoading(false);
    }
  }, [currentUserId]);

  // Fetch applicants for a particular job
  const fetchApplicants = async (jobId) => {
    try {
      setApplicationLoading((prev) => ({
        ...prev,
        [jobId]: true,
      }));

      const response = await api.get(`/applications/job/${jobId}`);

      setApplications((prev) => ({
        ...prev,
        [jobId]: response.data.applications || [],
      }));
    } catch (err) {
      console.error("Fetch Applicants Error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to load applicants."
      );
    } finally {
      setApplicationLoading((prev) => ({
        ...prev,
        [jobId]: false,
      }));
    }
  };

  // Show or hide applicants
  const toggleApplicants = async (jobId) => {
    if (expandedJob === jobId) {
      setExpandedJob(null);
      return;
    }

    setExpandedJob(jobId);

    if (!applications[jobId]) {
      await fetchApplicants(jobId);
    }
  };

  // Update application status
  const updateStatus = async (applicationId, jobId, status) => {
    try {
      setUpdatingApplication(applicationId);

      await api.put(
        `/applications/${applicationId}/status`,
        { status }
      );

      setApplications((prev) => ({
        ...prev,
        [jobId]: (prev[jobId] || []).map((application) =>
          application._id === applicationId
            ? { ...application, status }
            : application
        ),
      }));

      alert("Application status updated successfully!");
    } catch (err) {
      console.error("Update Status Error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to update application status."
      );
    } finally {
      setUpdatingApplication(null);
    }
  };

  // Delete a job posted by the recruiter
  const deleteJob = async (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/jobs/${jobId}`);

      setJobs((prevJobs) =>
        prevJobs.filter((job) => job._id !== jobId)
      );

      // Close the applicants panel if the deleted job was expanded
      setExpandedJob((currentJob) =>
        currentJob === jobId ? null : currentJob
      );

      // Remove the deleted job's applicants from local state
      setApplications((prevApplications) => {
        const updatedApplications = { ...prevApplications };
        delete updatedApplications[jobId];
        return updatedApplications;
      });

      alert("Job deleted successfully!");
    } catch (err) {
      console.error("Delete Job Error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to delete job. Please try again."
      );
    }
  };

  // Application status styles
  const getStatusStyle = (status) => {
    switch (status) {
      case "Accepted":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Dashboard Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

          <div>
            <p className="text-blue-600 font-semibold text-sm">
              RECRUITER DASHBOARD
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
              Welcome, {user?.name || "Recruiter"}!
            </h1>

            <p className="text-gray-500 mt-3">
              Manage your jobs and review applications.
            </p>
          </div>

          {/* Post New Job Button */}
          <button
            onClick={() => navigate("/post-job")}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-sm transition"
          >
            <Plus size={20} />
            Post New Job
          </button>

        </div>

        {/* Jobs Count */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8">
          <p className="text-gray-500 text-sm">
            Your Posted Jobs
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-2">
            {jobs.length}
          </h2>
        </div>

        {/* Loading */}
        {loading && (
          <div className="bg-white rounded-2xl p-12 text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent mx-auto" />

            <p className="text-gray-500 mt-4">
              Loading your jobs...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-white border border-red-200 rounded-2xl p-8 text-center">
            <p className="text-red-600">{error}</p>

            <button
              onClick={fetchJobs}
              className="mt-5 inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl"
            >
              <RefreshCw size={17} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty Jobs */}
        {!loading && !error && jobs.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
            <BriefcaseBusiness
              size={40}
              className="text-blue-600 mx-auto"
            />

            <h2 className="text-xl font-bold text-gray-900 mt-5">
              No Jobs Posted Yet
            </h2>

            <p className="text-gray-500 mt-2">
              You haven't posted any jobs yet.
            </p>

            <button
              onClick={() => navigate("/post-job")}
              className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              <Plus size={18} />
              Post Your First Job
            </button>
          </div>
        )}

        {/* Jobs List */}
        {!loading && !error && jobs.length > 0 && (
          <div className="space-y-6">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden"
              >
                <div className="p-6 sm:p-7">

                  <h2 className="text-xl font-bold text-gray-900">
                    {job.title}
                  </h2>

                  <p className="text-gray-600 mt-1">
                    {job.company}
                  </p>

                  {/* Edit and Delete Job Actions */}
                  <div className="flex flex-wrap gap-3 mt-5">

                    <button
                      type="button"
                      onClick={() => navigate(`/edit-job/${job._id}`)}
                      className="inline-flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold transition"
                    >
                      <Pencil size={17} />
                      Edit Job
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteJob(job._id)}
                      className="inline-flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 px-4 py-2 rounded-lg font-semibold transition"
                    >
                      <Trash2 size={17} />
                      Delete Job
                    </button>

                  </div>

                  <div className="flex flex-wrap gap-5 mt-5 text-sm text-gray-500">

                    <span className="flex items-center gap-2">
                      <MapPin size={17} />
                      {job.location}
                    </span>

                    <span className="flex items-center gap-2">
                      <IndianRupee size={17} />
                      {Number(job.salary).toLocaleString("en-IN")}
                    </span>

                    <span className="flex items-center gap-2">
                      <BriefcaseBusiness size={17} />
                      {job.jobType}
                    </span>

                  </div>

                  <button
                    onClick={() => toggleApplicants(job._id)}
                    className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
                  >
                    <Users size={18} />

                    {expandedJob === job._id
                      ? "Hide Applicants"
                      : "View Applicants"}
                  </button>

                </div>

                {/* Applicants Section */}
                {expandedJob === job._id && (
                  <div className="border-t border-gray-200 bg-gray-50 p-6 sm:p-7">

                    <h3 className="text-lg font-bold text-gray-900 mb-5">
                      Applicants
                    </h3>

                    {/* Applicants Loading */}
                    {applicationLoading[job._id] && (
                      <p className="text-gray-500">
                        Loading applicants...
                      </p>
                    )}

                    {/* No Applicants */}
                    {!applicationLoading[job._id] &&
                      applications[job._id]?.length === 0 && (
                        <div className="bg-white rounded-xl p-8 text-center">
                          <Users
                            size={32}
                            className="text-gray-400 mx-auto"
                          />

                          <p className="text-gray-600 mt-3">
                            No applications received for this job yet.
                          </p>
                        </div>
                      )}

                    {/* Applicants List */}
                    {!applicationLoading[job._id] &&
                      applications[job._id]?.length > 0 && (
                        <div className="space-y-4">

                          {applications[job._id].map((application) => {
                            const applicant = application.applicant;

                            return (
                              <div
                                key={application._id}
                                className="bg-white border border-gray-200 rounded-xl p-5"
                              >

                                <div className="flex flex-col sm:flex-row sm:justify-between gap-4">

                                  <div>
                                    <h4 className="font-bold text-gray-900 text-lg">
                                      {applicant?.name || "Applicant"}
                                    </h4>

                                    <p className="text-gray-500 text-sm mt-1">
                                      {applicant?.email || "Email unavailable"}
                                    </p>

                                    {applicant?.phone && (
                                      <p className="text-gray-500 text-sm mt-1">
                                        {applicant.phone}
                                      </p>
                                    )}
                                  </div>

                                  <span
                                    className={`self-start px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(application.status)}`}
                                  >
                                    {application.status}
                                  </span>

                                </div>

                                {/* Cover Letter */}
                                {application.coverLetter && (
                                  <div className="mt-5">

                                    <p className="text-sm font-semibold text-gray-700">
                                      Cover Letter
                                    </p>

                                    <p className="text-gray-600 text-sm mt-2 whitespace-pre-line">
                                      {application.coverLetter}
                                    </p>

                                  </div>
                                )}

                                {/* Resume */}
                                {application.resume && (
                                  <a
                                    href={application.resume}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 mt-5 text-blue-600 hover:text-blue-700 font-semibold text-sm"
                                  >
                                    <FileText size={17} />
                                    View Resume
                                    <ExternalLink size={15} />
                                  </a>
                                )}

                                {/* Update Application Status */}
                                <div className="border-t border-gray-100 mt-5 pt-5">

                                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Update Application Status
                                  </label>

                                  <select
                                    value={application.status}
                                    disabled={
                                      updatingApplication === application._id
                                    }
                                    onChange={(e) =>
                                      updateStatus(
                                        application._id,
                                        job._id,
                                        e.target.value
                                      )
                                    }
                                    className="w-full sm:w-64 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                                  >
                                    <option value="Pending">
                                      Pending
                                    </option>

                                    <option value="Accepted">
                                      Accepted
                                    </option>

                                    <option value="Rejected">
                                      Rejected
                                    </option>

                                  </select>

                                  {updatingApplication === application._id && (
                                    <p className="text-sm text-blue-600 mt-2">
                                      Updating status...
                                    </p>
                                  )}

                                </div>

                              </div>
                            );
                          })}

                        </div>
                      )}

                  </div>
                )}

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default RecruiterDashboard;