
import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  Menu,
  X,
  BriefcaseBusiness,
  UserCircle,
  LogOut,
  FileText,
  ChevronDown,
  Settings,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => {
    setIsOpen(false);
    setDropdownOpen(false);
  };

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  const handleLogout = () => {
    closeMenu();
    logout();
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `font-medium transition-colors ${
      isActive
        ? "text-blue-600"
        : "text-gray-600 hover:text-blue-600"
    }`;

  // Reusable Profile Avatar
  const ProfileAvatar = ({ size = "w-10 h-10" }) => {
    return (
      <div
        className={`${size} rounded-full overflow-hidden border-2 border-blue-100 bg-blue-50 flex items-center justify-center shrink-0`}
      >
        {user?.profilePicture ? (
          <img
            src={user.profilePicture}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        ) : (
          <UserCircle className="text-blue-600 w-7 h-7" />
        )}
      </div>
    );
  };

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

            {user?.role === "jobseeker" && (
              <NavLink
                to="/my-applications"
                className={navLinkClass}
              >
                My Applications
              </NavLink>
            )}

            {user?.role === "recruiter" && (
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
                  <FileText size={19} />
                  Post a Job
                </NavLink>
              </>
            )}

          </div>

          {/* Desktop Authentication */}
          <div className="hidden md:flex items-center gap-4">

            {user ? (
              <div className="relative" ref={dropdownRef}>

                {/* Profile Dropdown Trigger */}
                <button
                  type="button"
                  onClick={() =>
                    setDropdownOpen((prev) => !prev)
                  }
                  aria-expanded={dropdownOpen}
                  aria-label="Open user menu"
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition"
                >
                  <ProfileAvatar size="w-10 h-10" />

                  <div className="text-left max-w-32">
                    <p className="font-semibold text-gray-800 truncate">
                      {user.name || "Welcome"}
                    </p>

                    <p className="text-xs text-gray-500 capitalize">
                      {user.role}
                    </p>
                  </div>

                  <ChevronDown
                    size={18}
                    className={`text-gray-500 transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 bg-white border border-gray-200 rounded-2xl shadow-xl py-3 z-50">

                    {/* User Information */}
                    <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
                      <ProfileAvatar size="w-11 h-11" />

                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 truncate">
                          {user.name || "User"}
                        </p>

                        <p className="text-xs text-gray-500 capitalize">
                          {user.role}
                        </p>
                      </div>
                    </div>

                    {/* Profile */}
                    <NavLink
                      to="/profile"
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition ${
                          isActive
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-gray-50"
                        }`
                      }
                    >
                      <UserCircle size={19} />
                      My Profile
                    </NavLink>

                    {/* Applications */}
                    {user.role === "jobseeker" && (
                      <NavLink
                        to="/my-applications"
                        onClick={closeMenu}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition ${
                            isActive
                              ? "bg-blue-50 text-blue-600"
                              : "text-gray-700 hover:bg-gray-50"
                          }`
                        }
                      >
                        <FileText size={19} />
                        My Applications
                      </NavLink>
                    )}

                    {/* Recruiter Dashboard */}
                    {user.role === "recruiter" && (
                      <NavLink
                        to="/recruiter-dashboard"
                        onClick={closeMenu}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition ${
                            isActive
                              ? "bg-blue-50 text-blue-600"
                              : "text-gray-700 hover:bg-gray-50"
                          }`
                        }
                      >
                        <BriefcaseBusiness size={19} />
                        Recruiter Dashboard
                      </NavLink>
                    )}

                    {/* Divider */}
                    <div className="border-t border-gray-100 my-2" />

                    {/* Logout */}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-6 py-3 text-red-600 hover:bg-red-50 transition"
                    >
                      <LogOut size={19} />
                      Logout
                    </button>

                  </div>
                )}
              </div>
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
            type="button"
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

            {user?.role === "jobseeker" && (
              <NavLink
                to="/my-applications"
                onClick={closeMenu}
                className={navLinkClass}
              >
                My Applications
              </NavLink>
            )}

            {user?.role === "recruiter" && (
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
                  className={navLinkClass}
                >
                  <span className="flex items-center gap-2">
                    <FileText size={19} />
                    Post a Job
                  </span>
                </NavLink>
              </>
            )}

            <hr className="border-gray-200" />

            {user ? (
              <>
                {/* Mobile User Information */}
                <div className="flex items-center gap-3">
                  <ProfileAvatar size="w-12 h-12" />

                  <div>
                    <p className="font-semibold text-gray-900">
                      {user.name || "Welcome"}
                    </p>

                    <p className="text-sm text-gray-500 capitalize">
                      {user.role}
                    </p>
                  </div>
                </div>

                {/* Mobile Profile */}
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
                  type="button"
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
