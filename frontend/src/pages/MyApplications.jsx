
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  IndianRupee,
  FileText,
  RefreshCw,
  Clock3,
  CheckCircle2,
  XCircle,
  TrendingUp,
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

  // Dashboard statistics
  const totalApplications = applications.length;

  const pendingApplications = applications.filter(
    (app) => app.status === "Pending"
  ).length;

  const acceptedApplications = applications.filter(
    (app) => app.status === "Accepted"
  ).length;

  const rejectedApplications = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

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

  const stats = [
    {
      title: "Total Applications",
      count: totalApplications,
      icon: BriefcaseBusiness,
      style: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending",
      count: pendingApplications,
      icon: Clock3,
      style: "bg-yellow-50 text-yellow-600",
    },
    {
      title: "Accepted",
      count: acceptedApplications,
      icon: CheckCircle2,
      style: "bg-green-50 text-green-600",
    },
    {
      title: "Rejected",
      count: rejectedApplications,
      icon: XCircle,
      style: "bg-red-50 text-red-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
          <div>
            <p className="text-blue-600 font-semibold text-sm tracking-wide">
              JOB SEEKER DASHBOARD
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
              My Dashboard
            </h1>

            <p className="text-gray-500 mt-3">
              Track your job applications and monitor your progress.
            </p>
          </div>

          <Link
            to="/jobs"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition shadow-sm"
          >
            <BriefcaseBusiness size={19} />
            Find More Jobs
          </Link>
        </div>

        {/* Statistics Cards */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {stat.title}
                      </p>

                      <h2 className="text-3xl font-bold text-gray-900 mt-3">
                        {stat.count}
                      </h2>
                    </div>

                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.style}`}>
                      <Icon size={25} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Application Progress */}
        {!loading && !error && totalApplications > 0 && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-10 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <TrendingUp size={21} className="text-blue-600" />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  Application Overview
                </h2>

                <p className="text-sm text-gray-500">
                  Your current application progress
                </p>
              </div>
            </div>

            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden flex">
              <div
                className="bg-green-500 h-full"
                style={{
                  width: `${(acceptedApplications / totalApplications) * 100}%`,
                }}
              />

              <div
                className="bg-yellow-400 h-full"
                style={{
                  width: `${(pendingApplications / totalApplications) * 100}%`,
                }}
              />

              <div
                className="bg-red-500 h-full"
                style={{
                  width: `${(rejectedApplications / totalApplications) * 100}%`,
                }}
              />
            </div>

            <div className="flex flex-wrap gap-5 mt-4 text-sm">
              <span className="flex items-center gap-2 text-gray-600">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                Accepted
              </span>

              <span className="flex items-center gap-2 text-gray-600">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                Pending
              </span>

              <span className="flex items-center gap-2 text-gray-600">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                Rejected
              </span>
            </div>
          </div>
        )}

        {/* Recent Applications Heading */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Recent Applications
          </h2>

          <p className="text-gray-500 mt-1">
            Check the latest updates on your job applications.
          </p>
        </div>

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
                      {application.createdAt
                        ? new Date(application.createdAt).toLocaleDateString("en-IN")
                        : "Date unavailable"}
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
