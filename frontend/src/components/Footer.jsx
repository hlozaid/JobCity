
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Mail,
  MapPin,
  ArrowUp,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-5">
              <BriefcaseBusiness
                size={30}
                className="text-blue-500"
              />

              <span className="text-2xl font-bold text-white">
                Job<span className="text-blue-500">City</span>
              </span>
            </Link>

            <p className="text-gray-400 leading-7">
              Discover opportunities, connect with companies,
              and build a career that you love.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">
              <Link to="/" className="hover:text-blue-400 transition">
                Home
              </Link>

              <Link to="/jobs" className="hover:text-blue-400 transition">
                Find Jobs
              </Link>

              <Link to="/login" className="hover:text-blue-400 transition">
                Login
              </Link>

              <Link to="/register" className="hover:text-blue-400 transition">
                Register
              </Link>
            </div>
          </div>

          {/* For Job Seekers */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">
              For Job Seekers
            </h3>

            <div className="flex flex-col gap-4">
              <Link to="/jobs" className="hover:text-blue-400 transition">
                Browse Jobs
              </Link>

              <Link to="/my-applications" className="hover:text-blue-400 transition">
                My Applications
              </Link>

              <Link to="/register" className="hover:text-blue-400 transition">
                Create Account
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">
              Contact Us
            </h3>

            <div className="flex flex-col gap-5">

              <div className="flex items-center gap-3">
                <Mail size={19} className="text-blue-500" />
                <span>support@jobcity.com</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={19} className="text-blue-500" />
                <span>India</span>
              </div>

            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} JobCity. All rights reserved.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
          >
            Back to top
            <ArrowUp size={16} />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
