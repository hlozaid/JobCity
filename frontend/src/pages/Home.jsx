
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Users,
  Building2,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

function Home() {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    navigate(
      `/jobs?search=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}`
    );
  };

  const categories = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Java Developer",
    "React Developer",
    "Node.js Developer",
  ];

  const featuredJobs = [
    {
      title: "Frontend Developer",
      company: "Tech Solutions",
      location: "Noida, India",
      type: "Full Time",
      salary: "₹4 - 6 LPA",
    },
    {
      title: "MERN Stack Developer",
      company: "Digital Agency",
      location: "Delhi, India",
      type: "Full Time",
      salary: "₹5 - 8 LPA",
    },
    {
      title: "Java Developer",
      company: "IT Company",
      location: "Gurgaon, India",
      type: "Hybrid",
      salary: "₹4 - 7 LPA",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-2 text-xs font-medium text-blue-700 sm:mb-6 sm:px-4 sm:text-sm">
              <TrendingUp size={16} />
              Find your dream career
            </span>

            <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl lg:text-6xl">
              Find Your
              <span className="text-blue-600"> Dream Job </span>
              Today
            </h1>

            <p className="mx-auto mt-4 max-w-2xl px-1 text-sm leading-6 text-gray-600 sm:mt-6 sm:text-base md:text-lg md:leading-8">
              Discover exciting career opportunities, connect with top
              companies, and take the next step in your professional journey.
            </p>

            {/* Search Form */}
            <form
              onSubmit={handleSearch}
              className="mx-auto mt-8 flex w-full max-w-4xl flex-col gap-2 rounded-2xl border border-gray-100 bg-white p-3 shadow-xl sm:mt-10 sm:p-4 md:flex-row md:items-center md:gap-3"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3">
                <Search className="shrink-0 text-blue-600" size={21} />
                <input
                  type="text"
                  placeholder="Job title or keyword"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="min-w-0 w-full py-3 text-sm text-gray-700 outline-none sm:text-base"
                />
              </div>

              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border-t border-gray-200 px-3 pt-2 md:border-l md:border-t-0 md:pt-0">
                <MapPin className="shrink-0 text-blue-600" size={21} />
                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="min-w-0 w-full py-3 text-sm text-gray-700 outline-none sm:text-base"
                />
              </div>

              <button
                type="submit"
                className="w-full shrink-0 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:text-base md:w-auto md:px-8"
              >
                Search Jobs
              </button>
            </form>

            <p className="mt-5 px-2 text-xs leading-6 text-gray-500 sm:text-sm">
              Popular: React Developer, MERN Stack, Java Developer
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 md:gap-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 md:p-7">
            <BriefcaseBusiness className="mb-3 text-blue-600 sm:mb-4" size={28} />
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">1000+</h2>
            <p className="mt-2 text-sm text-gray-500 sm:text-base">Job Opportunities</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 md:p-7">
            <Building2 className="mb-3 text-indigo-600 sm:mb-4" size={28} />
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">500+</h2>
            <p className="mt-2 text-sm text-gray-500 sm:text-base">Companies</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 md:p-7">
            <Users className="mb-3 text-green-600 sm:mb-4" size={28} />
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">10,000+</h2>
            <p className="mt-2 text-sm text-gray-500 sm:text-base">Job Seekers</p>
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Explore Job Categories
          </h2>
          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Find opportunities in your favorite field.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/jobs?search=${encodeURIComponent(category)}`}
              className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:border-blue-500 hover:shadow-lg sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="break-words text-base font-semibold text-gray-900 sm:text-lg">
                    {category}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Explore opportunities
                  </p>
                </div>

                <ArrowRight
                  className="shrink-0 text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  size={22}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-3 sm:mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Featured Jobs
            </h2>
            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Explore some of the latest job opportunities.
            </p>
          </div>

          <Link
            to="/jobs"
            className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:flex"
          >
            View All Jobs
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {featuredJobs.map((job, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:shadow-lg sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-xl bg-blue-100 p-3">
                  <BriefcaseBusiness className="text-blue-600" size={23} />
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  {job.type}
                </span>
              </div>

              <h3 className="mt-5 break-words text-lg font-bold text-gray-900 sm:text-xl">
                {job.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500">{job.company}</p>

              <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={16} className="shrink-0" />
                <span>{job.location}</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
                <span className="font-semibold text-gray-900">{job.salary}</span>
                <Link
                  to="/jobs"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  View Jobs
                </Link>
              </div>
            </div>
          ))}
        </div>

        <Link
          to="/jobs"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-600 px-5 py-3 font-semibold text-blue-600 transition hover:bg-blue-50 sm:hidden"
        >
          View All Jobs
          <ArrowRight size={18} />
        </Link>
      </section>

      {/* CTA Section */}
      <section className="mx-auto mb-8 max-w-7xl px-4 py-8 sm:mb-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="rounded-2xl bg-blue-600 px-5 py-10 text-center text-white sm:rounded-3xl sm:px-10 sm:py-14 md:p-16">
          <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
            Ready to Start Your Career?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-blue-100 sm:text-base sm:leading-7">
            Create your account today and discover opportunities that match your
            skills and career goals.
          </p>

          <Link
            to="/register"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 font-semibold text-blue-600 transition hover:bg-blue-50 sm:mt-8 sm:px-8"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
