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
      `/jobs?search=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}`,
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
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <TrendingUp size={16} />
              Find your dream career
            </span>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Find Your
              <span className="text-blue-600"> Dream Job </span>
              Today
            </h1>

            <p className="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
              Discover exciting career opportunities, connect with top
              companies, and take the next step in your professional journey.
            </p>

            {/* Search Form */}
            <form
              onSubmit={handleSearch}
              className="mt-10 bg-white p-3 rounded-2xl shadow-xl border border-gray-100 flex flex-col md:flex-row gap-2 md:gap-3 w-full max-w-4xl mx-auto"
            >
              <div className="flex items-center gap-3 flex-1 px-4">
                <Search className="text-blue-600" size={22} />

                <input
                  type="text"
                  placeholder="Job title or keyword"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full py-3 outline-none text-gray-700"
                />
              </div>

              <div className="flex items-center gap-3 flex-1 px-4 border-t md:border-t-0 md:border-l border-gray-200">
                <MapPin className="text-blue-600" size={22} />

                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full py-3 outline-none text-gray-700"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto shrink-0 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Search Jobs
              </button>
            </form>

            <p className="text-gray-500 text-sm mt-5">
              Popular: React Developer, MERN Stack, Java Developer
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm">
            <BriefcaseBusiness className="text-blue-600 mb-4" size={30} />

            <h2 className="text-3xl font-bold text-gray-900">1000+</h2>

            <p className="text-gray-500 mt-2">Job Opportunities</p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm">
            <Building2 className="text-indigo-600 mb-4" size={30} />

            <h2 className="text-3xl font-bold text-gray-900">500+</h2>

            <p className="text-gray-500 mt-2">Companies</p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm">
            <Users className="text-green-600 mb-4" size={30} />

            <h2 className="text-3xl font-bold text-gray-900">10,000+</h2>

            <p className="text-gray-500 mt-2">Job Seekers</p>
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Explore Job Categories
            </h2>

            <p className="text-gray-500 mt-2">
              Find opportunities in your favorite field.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/jobs?search=${encodeURIComponent(category)}`}
              className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-lg transition group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {category}
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    Explore opportunities
                  </p>
                </div>

                <ArrowRight
                  className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition"
                  size={22}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Jobs</h2>

            <p className="text-gray-500 mt-2">
              Explore some of the latest job opportunities.
            </p>
          </div>

          <Link
            to="/jobs"
            className="hidden sm:flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
          >
            View All Jobs
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredJobs.map((job, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition"
            >
              <div className="flex items-start justify-between">
                <div className="bg-blue-100 p-3 rounded-xl">
                  <BriefcaseBusiness className="text-blue-600" size={24} />
                </div>

                <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                  {job.type}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mt-5">
                {job.title}
              </h3>

              <p className="text-gray-500 mt-2">{job.company}</p>

              <div className="flex items-center gap-2 text-gray-500 mt-4 text-sm">
                <MapPin size={16} />
                {job.location}
              </div>

              <div className="border-t border-gray-100 mt-5 pt-5 flex items-center justify-between">
                <span className="font-semibold text-gray-900">
                  {job.salary}
                </span>

                <Link
                  to="/jobs"
                  className="text-blue-600 font-medium hover:text-blue-700"
                >
                  View Jobs
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 mb-10">
        <div className="bg-blue-600 rounded-3xl p-10 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Start Your Career?
          </h2>

          <p className="text-blue-100 mt-4 max-w-xl mx-auto">
            Create your account today and discover opportunities that match your
            skills and career goals.
          </p>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 mt-8 bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition"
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
