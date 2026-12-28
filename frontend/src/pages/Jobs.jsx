
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Clock,
  IndianRupee,
  SlidersHorizontal,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const [keyword, setKeyword] = useState(searchParams.get("search") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [jobType, setJobType] = useState("");
  const [experience, setExperience] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/jobs");
      setJobs(response.data.jobs || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load jobs. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    setKeyword(searchParams.get("search") || "");
    setLocation(searchParams.get("location") || "");
  }, [searchParams]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchText = keyword.toLowerCase().trim();
      const locationText = location.toLowerCase().trim();

      const matchesKeyword =
        !searchText ||
        job.title?.toLowerCase().includes(searchText) ||
        job.company?.toLowerCase().includes(searchText) ||
        job.skills?.some((skill) =>
          skill.toLowerCase().includes(searchText)
        );

      const matchesLocation =
        !locationText || job.location?.toLowerCase().includes(locationText);

      const matchesType = !jobType || job.jobType === jobType;

      const matchesExperience =
        !experience || job.experienceLevel === experience;

      return (
        matchesKeyword &&
        matchesLocation &&
        matchesType &&
        matchesExperience
      );
    });
  }, [jobs, keyword, location, jobType, experience]);

  const handleSearch = (e) => {
    e.preventDefault();

    setSearchParams({
      search: keyword,
      location: location,
    });
  };

  const clearFilters = () => {
    setKeyword("");
    setLocation("");
    setJobType("");
    setExperience("");
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-9 sm:py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Find Your Next{" "}
              <span className="text-blue-600">Opportunity</span>
            </h1>

            <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-lg max-w-2xl mx-auto">
              Explore jobs that match your skills and career goals.
            </p>
          </div>

          {/* Search Form */}
          <form
            onSubmit={handleSearch}
            className="max-w-4xl mx-auto mt-7 sm:mt-10 bg-white p-3 sm:p-4 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row gap-2 sm:gap-3"
          >
            <div className="flex items-center gap-3 flex-1 px-3 min-w-0">
              <Search size={20} className="text-blue-600 shrink-0" />

              <input
                type="text"
                placeholder="Job title, company or skill"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full min-w-0 py-3 text-sm sm:text-base outline-none text-gray-700"
              />
            </div>

            <div className="flex items-center gap-3 flex-1 px-3 min-w-0 md:border-l border-gray-200">
              <MapPin size={20} className="text-blue-600 shrink-0" />

              <input
                type="text"
                placeholder="City or location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full min-w-0 py-3 text-sm sm:text-base outline-none text-gray-700"
              />
            </div>

            <button
              type="submit"
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold text-sm sm:text-base transition"
            >
              Search Jobs
            </button>
          </form>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Available Jobs
            </h2>

            <p className="text-gray-500 mt-1 sm:mt-2 text-sm sm:text-base">
              {loading
                ? "Loading jobs..."
                : `${filteredJobs.length} job(s) found`}
            </p>
          </div>

          <button
            onClick={clearFilters}
            className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 text-sm sm:text-base self-start sm:self-auto"
          >
            <RefreshCw size={17} />
            Clear Filters
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 sm:gap-7 lg:gap-8">
          {/* Filters */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4 sm:mb-6">
                <SlidersHorizontal size={20} className="text-blue-600" />

                <h3 className="font-bold text-gray-900 text-base sm:text-lg">
                  Filters
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5 lg:gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
                    Job Type
                  </label>

                  <select
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl p-3 text-sm sm:text-base outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">All Job Types</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
                    Experience Level
                  </label>

                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl p-3 text-sm sm:text-base outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">All Experience</option>
                    <option value="Fresher">Fresher</option>
                    <option value="Junior">Junior</option>
                    <option value="Mid-level">Mid-level</option>
                    <option value="Senior">Senior</option>
                  </select>
                </div>
              </div>
            </div>
          </aside>

          {/* Job Results */}
          <div className="lg:col-span-3 min-w-0">
            {loading && (
              <div className="bg-white rounded-2xl border border-gray-200 p-8 sm:p-12 text-center">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-600 border-t-transparent mx-auto"></div>

                <p className="text-gray-500 mt-4 text-sm sm:text-base">
                  Finding the best jobs for you...
                </p>
              </div>
            )}

            {!loading && error && (
              <div className="bg-white rounded-2xl border border-red-200 p-6 sm:p-8 text-center">
                <p className="text-red-600 font-medium text-sm sm:text-base">
                  {error}
                </p>

                <button
                  onClick={fetchJobs}
                  className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 text-sm sm:text-base"
                >
                  Try Again
                </button>
              </div>
            )}

            {!loading && !error && filteredJobs.length === 0 && (
              <div className="bg-white rounded-2xl border border-gray-200 p-8 sm:p-12 text-center">
                <BriefcaseBusiness
                  size={42}
                  className="text-gray-300 mx-auto"
                />

                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mt-5">
                  No Jobs Found
                </h3>

                <p className="text-gray-500 mt-2 text-sm sm:text-base">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-5 text-blue-600 font-semibold hover:underline text-sm sm:text-base"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {!loading && !error && filteredJobs.length > 0 && (
              <div className="space-y-4 sm:space-y-5">
                {filteredJobs.map((job) => (
                  <div
                    key={job._id}
                    className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 lg:p-7 shadow-sm hover:shadow-md hover:border-blue-200 transition"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-5">
                      <div className="flex gap-3 sm:gap-4 min-w-0">
                        <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                          <BriefcaseBusiness
                            size={23}
                            className="text-blue-600 sm:w-7 sm:h-7"
                          />
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-base sm:text-xl font-bold text-gray-900 break-words">
                            {job.title}
                          </h3>

                          <p className="text-gray-600 mt-1 text-sm sm:text-base break-words">
                            {job.company}
                          </p>
                        </div>
                      </div>

                      <span className="self-start bg-blue-50 text-blue-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
                        {job.jobType}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-4 sm:gap-x-6 gap-y-3 mt-5 sm:mt-6 text-xs sm:text-sm text-gray-500">
                      <span className="flex items-center gap-1.5 sm:gap-2 break-all">
                        <MapPin size={16} className="text-blue-600 shrink-0" />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-1.5 sm:gap-2">
                        <Clock size={16} className="text-blue-600 shrink-0" />
                        {job.experienceLevel}
                      </span>

                      <span className="flex items-center gap-1.5 sm:gap-2">
                        <IndianRupee
                          size={16}
                          className="text-blue-600 shrink-0"
                        />
                        {Number(job.salary).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <p className="text-gray-600 mt-4 sm:mt-5 text-sm sm:text-base leading-6 sm:leading-7 line-clamp-2">
                      {job.description}
                    </p>

                    {job.skills?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4 sm:mt-5">
                        {job.skills.map((skill, index) => (
                          <span
                            key={`${job._id}-${index}`}
                            className="bg-gray-100 text-gray-700 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="border-t border-gray-100 mt-5 sm:mt-6 pt-4 sm:pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                      <p className="text-xs text-gray-400">
                        Posted{" "}
                        {job.createdAt
                          ? new Date(job.createdAt).toLocaleDateString("en-IN")
                          : "Recently"}
                      </p>

                      <Link
                        to={`/jobs/${job._id}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-6 py-3 rounded-xl font-semibold text-sm sm:text-base transition"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Jobs;
