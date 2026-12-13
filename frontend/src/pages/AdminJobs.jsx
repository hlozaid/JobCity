
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Search,
  RefreshCw,
  Trash2,
  Eye,
  X,
  MapPin,
  IndianRupee,
  UserRound,
  CalendarDays,
  Clock,
  Building2,
  AlertCircle,
} from "lucide-react";

import api from "../services/api";

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedJob, setSelectedJob] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/jobs", {
        params: {
          search: search.trim(),
          jobType,
        },
      });

      setJobs(response.data.jobs || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load jobs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [search, jobType]);

  const handleViewDetails = async (id) => {
    try {
      setDetailsLoading(true);
      setSelectedJob(null);

      const response = await api.get(`/admin/jobs/${id}`);
      setSelectedJob(response.data.job);
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to load job details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      setDeleting(true);

      await api.delete(`/admin/jobs/${deleteId}`);

      setJobs((prev) =>
        prev.filter((job) => job._id !== deleteId)
      );

      setDeleteId(null);
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to delete job."
      );
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatSalary = (salary) => {
    if (!salary && salary !== 0) return "Not specified";

    return `₹${Number(salary).toLocaleString("en-IN")}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-blue-600">
              <BriefcaseBusiness size={22} />
              <span className="font-semibold">Admin Panel</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Manage Jobs
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              View, search, filter and manage all posted jobs.
            </p>
          </div>

          <button
            onClick={fetchJobs}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Total Jobs */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <BriefcaseBusiness size={25} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Total Jobs Found</p>
              <h2 className="text-2xl font-bold text-gray-900">
                {jobs.length}
              </h2>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-3">

          <div className="relative md:col-span-2">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search by job title, company or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
          </select>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Jobs Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              All Posted Jobs
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <RefreshCw
                size={28}
                className="animate-spin text-blue-600"
              />
            </div>
          ) : jobs.length === 0 ? (
            <div className="py-16 text-center">
              <BriefcaseBusiness
                size={42}
                className="mx-auto mb-3 text-gray-300"
              />

              <h3 className="font-semibold text-gray-700">
                No jobs found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Job Details</th>
                    <th className="px-5 py-4">Location</th>
                    <th className="px-5 py-4">Salary</th>
                    <th className="px-5 py-4">Job Type</th>
                    <th className="px-5 py-4">Recruiter</th>
                    <th className="px-5 py-4">Posted Date</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {jobs.map((job) => (
                    <tr
                      key={job._id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {job.title}
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          {job.company}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={15} />
                          {job.location || "N/A"}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-gray-700">
                        {formatSalary(job.salary)}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                          {job.jobType || "N/A"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-800">
                          {job.postedBy?.name || "Unknown"}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {job.postedBy?.email || "N/A"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {formatDate(job.createdAt)}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleViewDetails(job._id)}
                            title="View Details"
                            className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() => setDeleteId(job._id)}
                            title="Delete Job"
                            className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Job Details Modal */}
      {(selectedJob || detailsLoading) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">

            <div className="sticky top-0 flex items-center justify-between border-b bg-white px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">
                Job Details
              </h2>

              <button
                onClick={() => setSelectedJob(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            {detailsLoading ? (
              <div className="flex justify-center py-16">
                <RefreshCw
                  size={28}
                  className="animate-spin text-blue-600"
                />
              </div>
            ) : selectedJob ? (
              <div className="space-y-6 p-6">

                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {selectedJob.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-gray-500">
                    <Building2 size={17} />
                    {selectedJob.company}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="mb-2 text-xs text-gray-500">Location</p>
                    <p className="flex items-center gap-2 font-medium text-gray-800">
                      <MapPin size={17} />
                      {selectedJob.location || "N/A"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="mb-2 text-xs text-gray-500">Salary</p>
                    <p className="flex items-center gap-2 font-medium text-gray-800">
                      <IndianRupee size={17} />
                      {formatSalary(selectedJob.salary)}
                    </p>
                  </div>

                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="mb-2 text-xs text-gray-500">Job Type</p>
                    <p className="font-medium text-gray-800">
                      {selectedJob.jobType || "N/A"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="mb-2 text-xs text-gray-500">Experience</p>
                    <p className="flex items-center gap-2 font-medium text-gray-800">
                      <Clock size={17} />
                      {selectedJob.experienceLevel || "N/A"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-gray-50 p-4 sm:col-span-2">
                    <p className="mb-2 text-xs text-gray-500">Recruiter</p>
                    <p className="flex items-center gap-2 font-medium text-gray-800">
                      <UserRound size={17} />
                      {selectedJob.postedBy?.name || "Unknown"}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {selectedJob.postedBy?.email || "N/A"}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 font-semibold text-gray-900">
                    Job Description
                  </h4>
                  <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
                    {selectedJob.description || "No description available."}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 font-semibold text-gray-900">
                    Required Skills
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {selectedJob.skills?.length > 0 ? (
                      selectedJob.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="rounded-full bg-blue-50 px-3 py-1.5 text-sm text-blue-700"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">
                        No skills specified.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t pt-4 text-sm text-gray-500">
                  <CalendarDays size={17} />
                  Posted on {formatDate(selectedJob.createdAt)}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Trash2 size={23} />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Delete Job?
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Are you sure you want to permanently delete this job?
              All applications and related notifications associated
              with this job will also be deleted.
            </p>

            <p className="mt-3 text-sm font-semibold text-red-600">
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="rounded-lg border border-gray-300 px-4 py-2.5 font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? (
                  <RefreshCw size={16} className="animate-spin" />
                ) : (
                  <Trash2 size={16} />
                )}
                {deleting ? "Deleting..." : "Delete Job"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminJobs;
