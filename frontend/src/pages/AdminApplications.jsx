
import { useEffect, useState } from "react";
import api from "../services/api";

import {
  ClipboardList,
  Search,
  RefreshCw,
  Trash2,
  Eye,
  X,
  UserRound,
  BriefcaseBusiness,
  CalendarDays,
  FileText,
  ExternalLink,
  AlertCircle,
  Building2,
  CheckCircle,
  Save,
} from "lucide-react";

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedApplication, setSelectedApplication] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [newStatus, setNewStatus] = useState("Pending");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusError, setStatusError] = useState("");

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/applications", {
        params: {
          search: search.trim(),
          status,
        },
      });

      setApplications(response.data.applications || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchApplications();
    }, 400);

    return () => clearTimeout(timer);
  }, [search, status]);

  const viewDetails = async (id) => {
    try {
      setDetailsLoading(true);
      setSelectedApplication(null);
      setStatusMessage("");
      setStatusError("");

      const response = await api.get(`/admin/applications/${id}`);

      const application =
        response.data.application || response.data;

      setSelectedApplication(application);
      setNewStatus(application.status || "Pending");
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to load application details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  // Update Application Status
  const handleStatusUpdate = async () => {
    if (!selectedApplication) return;

    try {
      setUpdatingStatus(true);
      setStatusMessage("");
      setStatusError("");

      const response = await api.put(
        `/admin/applications/${selectedApplication._id}/status`,
        { status: newStatus }
      );

      const updatedApplication =
        response.data.application || {
          ...selectedApplication,
          status: newStatus,
        };

      setSelectedApplication((prev) => ({
        ...prev,
        ...updatedApplication,
        status: newStatus,
      }));

      setApplications((prev) =>
        prev.map((application) =>
          application._id === selectedApplication._id
            ? { ...application, status: newStatus }
            : application
        )
      );

      setStatusMessage("Application status updated successfully.");
    } catch (err) {
      setStatusError(
        err.response?.data?.message ||
          "Unable to update application status."
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);

      await api.delete(`/admin/applications/${deleteId}`);

      setApplications((prev) =>
        prev.filter((application) => application._id !== deleteId)
      );

      setDeleteId(null);
      setSelectedApplication(null);
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to delete application."
      );
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (value) => {
    switch (value) {
      case "Accepted":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="flex items-center gap-3 text-2xl font-bold text-gray-900 sm:text-3xl">
              <ClipboardList className="text-blue-600" size={30} />
              Manage Applications
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              View, search and manage all job applications.
            </p>
          </div>

          <button
            onClick={fetchApplications}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Filters */}
        <div className="mb-6 grid gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-2">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={19}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search applicant or job..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Accepted">Accepted</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Application Count */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Total Applications:{" "}
            <span className="font-bold text-gray-900">
              {applications.length}
            </span>
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {loading ? (
            <div className="flex justify-center py-16">
              <RefreshCw className="animate-spin text-blue-600" size={30} />
            </div>
          ) : applications.length === 0 ? (
            <div className="py-16 text-center">
              <ClipboardList
                className="mx-auto mb-3 text-gray-300"
                size={45}
              />
              <h3 className="font-semibold text-gray-800">
                No applications found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or status filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-6 py-4">Applicant</th>
                    <th className="px-6 py-4">Job</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Applied On</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {applications.map((application) => (
                    <tr
                      key={application._id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">
                          {application.applicant?.name || "Unknown"}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {application.applicant?.email || "N/A"}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">
                          {application.job?.title || "Job unavailable"}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {application.job?.company || "N/A"}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            application.status
                          )}`}
                        >
                          {application.status || "Pending"}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {formatDate(application.createdAt)}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => viewDetails(application._id)}
                            title="View Details"
                            className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() => setDeleteId(application._id)}
                            title="Delete Application"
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

      {/* Details Modal */}
      {(detailsLoading || selectedApplication) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b bg-white px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">
                Application Details
              </h2>

              <button
                onClick={() => setSelectedApplication(null)}
                disabled={updatingStatus}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            {detailsLoading ? (
              <div className="flex justify-center py-16">
                <RefreshCw className="animate-spin text-blue-600" size={30} />
              </div>
            ) : (
              <div className="space-y-6 p-6">

                {/* Applicant */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                    <UserRound size={19} className="text-blue-600" />
                    Applicant Information
                  </h3>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="font-semibold text-gray-900">
                      {selectedApplication?.applicant?.name || "N/A"}
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      {selectedApplication?.applicant?.email || "N/A"}
                    </p>
                  </div>
                </div>

                {/* Job */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                    <BriefcaseBusiness size={19} className="text-blue-600" />
                    Job Information
                  </h3>

                  <div className="space-y-2 rounded-xl bg-gray-50 p-4 text-sm">
                    <p className="font-semibold text-gray-900">
                      {selectedApplication?.job?.title || "N/A"}
                    </p>

                    <p className="flex items-center gap-2 text-gray-600">
                      <Building2 size={16} />
                      {selectedApplication?.job?.company || "N/A"}
                    </p>

                    <p className="text-gray-600">
                      Location: {selectedApplication?.job?.location || "N/A"}
                    </p>

                    <p className="text-gray-600">
                      Recruiter:{" "}
                      {selectedApplication?.job?.postedBy?.name || "N/A"}
                    </p>
                  </div>
                </div>

                {/* Application Details */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                    <FileText size={19} className="text-blue-600" />
                    Application Information
                  </h3>

                  <div className="space-y-4 rounded-xl bg-gray-50 p-4 text-sm">

                    <p>
                      <span className="font-medium text-gray-700">
                        Current Status:
                      </span>{" "}
                      <span
                        className={`ml-1 rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          selectedApplication?.status
                        )}`}
                      >
                        {selectedApplication?.status || "Pending"}
                      </span>
                    </p>

                    <p className="flex items-center gap-2 text-gray-600">
                      <CalendarDays size={16} />
                      Applied: {formatDate(selectedApplication?.createdAt)}
                    </p>

                    {/* Admin Status Update */}
                    <div className="rounded-xl border border-blue-200 bg-white p-4">
                      <h4 className="mb-3 font-semibold text-gray-900">
                        Update Application Status
                      </h4>

                      <div className="flex flex-col gap-3 sm:flex-row">
                        <select
                          value={newStatus}
                          onChange={(e) => {
                            setNewStatus(e.target.value);
                            setStatusMessage("");
                            setStatusError("");
                          }}
                          disabled={updatingStatus}
                          className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Accepted">Accepted</option>
                          <option value="Rejected">Rejected</option>
                        </select>

                        <button
                          onClick={handleStatusUpdate}
                          disabled={
                            updatingStatus ||
                            newStatus === selectedApplication?.status
                          }
                          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {updatingStatus ? (
                            <RefreshCw size={17} className="animate-spin" />
                          ) : (
                            <Save size={17} />
                          )}
                          {updatingStatus ? "Updating..." : "Update Status"}
                        </button>
                      </div>

                      {statusMessage && (
                        <p className="mt-3 flex items-center gap-2 text-sm text-green-700">
                          <CheckCircle size={17} />
                          {statusMessage}
                        </p>
                      )}

                      {statusError && (
                        <p className="mt-3 flex items-center gap-2 text-sm text-red-600">
                          <AlertCircle size={17} />
                          {statusError}
                        </p>
                      )}
                    </div>

                    {/* Cover Letter */}
                    <div>
                      <p className="mb-2 font-medium text-gray-700">
                        Cover Letter
                      </p>
                      <p className="whitespace-pre-wrap rounded-lg border border-gray-200 bg-white p-3 text-gray-600">
                        {selectedApplication?.coverLetter ||
                          "No cover letter provided."}
                      </p>
                    </div>

                    {/* Resume */}
                    {selectedApplication?.resume && (
                      <a
                        href={selectedApplication.resume}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700"
                      >
                        <FileText size={17} />
                        View Resume
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Trash2 size={23} />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Delete Application?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Are you sure you want to permanently delete this application?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete Application"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminApplications;
