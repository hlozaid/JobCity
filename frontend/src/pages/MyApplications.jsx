
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  IndianRupee,
  FileText,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/applications/my-applications");

      setApplications(response.data.applications || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Accepted":
        return "bg-green-50 text-green-700";

      case "Rejected":
        return "bg-red-50 text-red-700";

      default:
        return "bg-yellow-50 text-yellow-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-blue-600 font-semibold text-sm">
              JOB SEEKER DASHBOARD
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
              My Applications
            </h1>

            <p className="text-gray-500 mt-3">
              Track all your job applications in one place.
            </p>
          </div>

          <Link
            to="/jobs"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            <BriefcaseBusiness size={19} />
            Find More Jobs
          </Link>
        </div>

        {/* Summary */}
        {!loading && !error && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
            <p className="text-gray-500 text-sm">
              Total Applications
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              {applications.length}
            </h2>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent mx-auto" />

            <p className="text-gray-500 mt-4">
              Loading your applications...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-white border border-red-200 rounded-2xl p-8 text-center">
            <p className="text-red-600">{error}</p>

            <button
              onClick={fetchApplications}
              className="mt-5 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
            >
              <RefreshCw size={17} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && applications.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-2xl p-10 sm:p-14 text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto">
              <FileText size={30} className="text-blue-600" />
            </div>

            <h2 className="text-xl font-bold text-gray-900 mt-5">
              No Applications Yet
            </h2>

            <p className="text-gray-500 mt-2">
              You haven't applied for any jobs. Start exploring opportunities!
            </p>

            <Link
              to="/jobs"
              className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Explore Jobs
            </Link>
          </div>
        )}

        {/* Applications List */}
        {!loading && !error && applications.length > 0 && (
          <div className="space-y-5">

            {applications.map((application) => {
              const job = application.job;

              return (
                <div
                  key={application._id}
                  className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

                    <div className="flex items-start gap-4 min-w-0">
                      <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                        <BriefcaseBusiness
                          size={27}
                          className="text-blue-600"
                        />
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-xl font-bold text-gray-900">
                          {job?.title || "Job no longer available"}
                        </h2>

                        <p className="text-gray-600 mt-1">
                          {job?.company || "Company unavailable"}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`self-start px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(application.status)}`}
                    >
                      {application.status || "Pending"}
                    </span>

                  </div>

                  {job && (
                    <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 text-sm text-gray-500">

                      <span className="flex items-center gap-2">
                        <MapPin size={17} className="text-blue-600" />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-2">
                        <IndianRupee size={17} className="text-blue-600" />
                        {Number(job.salary).toLocaleString("en-IN")}
                      </span>

                      <span className="flex items-center gap-2">
                        <BriefcaseBusiness size={17} className="text-blue-600" />
                        {job.jobType}
                      </span>

                    </div>
                  )}

                  <div className="border-t border-gray-100 mt-6 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <p className="text-sm text-gray-400 flex items-center gap-2">
                      <CalendarDays size={16} />
                      Applied on{" "}
                      {new Date(application.createdAt).toLocaleDateString("en-IN")}
                    </p>

                    {job && (
                      <Link
                        to={`/jobs/${job._id}`}
                        className="text-blue-600 font-semibold hover:text-blue-700"
                      >
                        View Job Details →
                      </Link>
                    )}

                  </div>
                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
}

export default MyApplications;
