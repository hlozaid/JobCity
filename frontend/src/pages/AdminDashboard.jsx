
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import api from "../services/api";

import {
  ShieldCheck,
  Users,
  BriefcaseBusiness,
  FileText,
  UserCheck,
  UserRound,
  RefreshCw,
  ArrowRight,
  ClipboardList,
} from "lucide-react";

function AdminDashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalJobseekers: 0,
    totalRecruiters: 0,
    totalJobs: 0,
    totalApplications: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/stats");

      setStats(response.data.stats);
    } catch (err) {
      console.error("Dashboard Stats Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load dashboard statistics"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Jobseekers",
      value: stats.totalJobseekers,
      icon: UserRound,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Recruiters",
      value: stats.totalRecruiters,
      icon: UserCheck,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Total Jobs",
      value: stats.totalJobs,
      icon: BriefcaseBusiness,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Total Applications",
      value: stats.totalApplications,
      icon: FileText,
      color: "bg-pink-100 text-pink-600",
    },
  ];

  const managementCards = [
    {
      title: "Manage Users",
      description:
        "View all registered users, search accounts, filter roles and manage user records.",
      path: "/admin/users",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Manage Jobs",
      description:
        "View job postings, search jobs, filter job types and manage job listings.",
      path: "/admin/jobs",
      icon: BriefcaseBusiness,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Manage Applications",
      description:
        "View applications, search applicants, filter application status and manage records.",
      path: "/admin/applications",
      icon: ClipboardList,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Dashboard Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3">
              <ShieldCheck className="h-8 w-8 text-blue-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Admin Dashboard
              </h1>

              <p className="text-gray-500">
                Welcome back, {user?.name || "Admin"}
              </p>
            </div>
          </div>

          <button
            onClick={fetchStats}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh Stats
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {/* Statistics Cards */}
        <section className="mb-12">
          <h2 className="mb-5 text-xl font-bold text-gray-900">
            Platform Overview
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-medium text-gray-600">
                      {stat.title}
                    </h3>

                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon size={24} />
                    </div>
                  </div>

                  <p className="text-3xl font-bold text-gray-900">
                    {loading ? "..." : stat.value}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Management Section */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Management
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage users, jobs and applications from one place.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {managementCards.map((card) => {
              const Icon = card.icon;

              return (
                <Link
                  key={card.title}
                  to={card.path}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className={`rounded-xl p-3 ${card.color}`}>
                      <Icon size={26} />
                    </div>

                    <ArrowRight
                      size={20}
                      className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                    />
                  </div>

                  <h3 className="text-lg font-bold text-gray-900">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {card.description}
                  </p>

                  <div className="mt-5 text-sm font-semibold text-blue-600">
                    Manage Now
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}

export default AdminDashboard;
