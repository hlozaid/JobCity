
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  BriefcaseBusiness,
  UserCircle,
  LogOut,
  FileText,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `font-medium transition-colors ${
      isActive
        ? "text-blue-600"
        : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 shrink-0"
          >
            <BriefcaseBusiness
              size={32}
              className="text-blue-600 shrink-0"
            />

            <span className="text-2xl font-bold text-gray-900">
              Job<span className="text-blue-600">City</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">

            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/jobs" className={navLinkClass}>
              Find Jobs
            </NavLink>

            {user && user.role === "jobseeker" && (
              <NavLink
                to="/my-applications"
                className={navLinkClass}
              >
                My Applications
              </NavLink>
            )}

            {user && user.role === "recruiter" && (
              <>
                <NavLink
                  to="/recruiter-dashboard"
                  className={navLinkClass}
                >
                  Dashboard
                </NavLink>

                <NavLink
                  to="/post-job"
                  className={({ isActive }) =>
                    `${navLinkClass({ isActive })} flex items-center gap-2 whitespace-nowrap`
                  }
                >
                  <FileText
                    size={20}
                    strokeWidth={2}
                    className="shrink-0"
                  />
                  <span className="whitespace-nowrap">
                    Post a Job
                  </span>
                </NavLink>
              </>
            )}

          </div>

          {/* Desktop Authentication */}
          <div className="hidden md:flex items-center gap-4">

            {user ? (
              <>
                {/* User Name */}
                <div className="flex items-center gap-2 text-gray-700">
                  <UserCircle
                    size={22}
                    className="text-blue-600 shrink-0"
                  />

                  <span className="font-medium max-w-32 truncate">
                    {user.name || "Welcome"}
                  </span>
                </div>

                {/* Profile Link */}
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `flex items-center gap-2 font-medium transition-colors ${
                      isActive
                        ? "text-blue-600"
                        : "text-gray-600 hover:text-blue-600"
                    }`
                  }
                >
                  <UserCircle size={19} />
                  Profile
                </NavLink>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-50 text-red-600 px-5 py-3 rounded-xl font-semibold hover:bg-red-100 transition"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="font-semibold text-gray-700 hover:text-blue-600 transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-100 py-5 flex flex-col gap-5">

            <NavLink
              to="/"
              onClick={closeMenu}
              className={navLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/jobs"
              onClick={closeMenu}
              className={navLinkClass}
            >
              Find Jobs
            </NavLink>

            {user && user.role === "jobseeker" && (
              <NavLink
                to="/my-applications"
                onClick={closeMenu}
                className={navLinkClass}
              >
                My Applications
              </NavLink>
            )}

            {user && user.role === "recruiter" && (
              <>
                <NavLink
                  to="/recruiter-dashboard"
                  onClick={closeMenu}
                  className={navLinkClass}
                >
                  Dashboard
                </NavLink>

                <NavLink
                  to="/post-job"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `${navLinkClass({ isActive })} flex items-center gap-2 whitespace-nowrap`
                  }
                >
                  <FileText
                    size={20}
                    strokeWidth={2}
                    className="shrink-0"
                  />
                  <span className="whitespace-nowrap">
                    Post a Job
                  </span>
                </NavLink>
              </>
            )}

            <hr className="border-gray-200" />

            {user ? (
              <>
                {/* Mobile User Name */}
                <div className="flex items-center gap-2 text-gray-700">
                  <UserCircle
                    size={22}
                    className="text-blue-600"
                  />

                  <span className="font-medium">
                    {user.name || "Welcome"}
                  </span>
                </div>

                {/* Mobile Profile Link */}
                <NavLink
                  to="/profile"
                  onClick={closeMenu}
                  className={navLinkClass}
                >
                  <span className="flex items-center gap-2">
                    <UserCircle size={19} />
                    My Profile
                  </span>
                </NavLink>

                {/* Mobile Logout */}
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 bg-red-50 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-100 transition"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="font-semibold text-gray-700"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="bg-blue-600 text-white text-center py-3 rounded-xl font-semibold"
                >
                  Get Started
                </Link>
              </>
            )}

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
