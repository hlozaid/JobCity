
import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  Menu,
  X,
  Bell,
  BriefcaseBusiness,
  UserCircle,
  LogOut,
  FileText,
  ChevronDown,
  CheckCheck,
  Users,
  ShieldCheck,
  ClipboardList,
  LayoutDashboard,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [notifications, setNotifications] = useState([]);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationLoading, setNotificationLoading] = useState(false);

  const dropdownRef = useRef(null);
  const notificationRef = useRef(null);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isAdmin = user?.role === "admin";
  const isRecruiter = user?.role === "recruiter";
  const isJobseeker = user?.role === "jobseeker";

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const closeMenu = () => {
    setIsOpen(false);
    setDropdownOpen(false);
    setNotificationOpen(false);
  };

  // Fetch Notifications
  useEffect(() => {
    if (!user?._id) {
      setNotifications([]);
      return;
    }

    let isMounted = true;

    const fetchNotifications = async () => {
      try {
        setNotificationLoading(true);

        const response = await api.get("/notifications");

        if (isMounted) {
          setNotifications(
            response.data.notifications ||
              response.data.data?.notifications ||
              []
          );
        }
      } catch (error) {
        console.error("Failed to fetch notifications:", error);
      } finally {
        if (isMounted) {
          setNotificationLoading(false);
        }
      }
    };

    fetchNotifications();

    return () => {
      isMounted = false;
    };
  }, [user?._id]);

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setNotificationOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Mark Single Notification as Read
  const markAsRead = async (notificationId) => {
    try {
      await api.put(`/notifications/${notificationId}/read`);

      setNotifications((prev) =>
        prev.map((notification) =>
          notification._id === notificationId
            ? { ...notification, isRead: true }
            : notification
        )
      );
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  // Mark All Notifications as Read
  const markAllAsRead = async () => {
    try {
      await api.put("/notifications/read-all");

      setNotifications((prev) =>
        prev.map((notification) => ({
          ...notification,
          isRead: true,
        }))
      );
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error);
    }
  };

  // Handle Notification Click
  const handleNotificationClick = async (notification) => {
    if (!notification.isRead) {
      await markAsRead(notification._id);
    }

    setNotificationOpen(false);
    setIsOpen(false);

    if (notification.relatedJob?._id) {
      navigate(`/jobs/${notification.relatedJob._id}`);
    } else {
      navigate("/notifications");
    }
  };

  // Logout
  const handleLogout = () => {
    closeMenu();
    logout();
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap font-medium transition-colors ${
      isActive
        ? "text-blue-600"
        : "text-gray-600 hover:text-blue-600"
    }`;

  const adminLinkClass = ({ isActive }) =>
    `flex items-center gap-2 whitespace-nowrap font-medium transition-colors ${
      isActive
        ? "text-blue-600"
        : "text-gray-600 hover:text-blue-600"
    }`;

  // Profile Avatar
  const ProfileAvatar = ({ size = "w-10 h-10" }) => (
    <div
      className={`${size} flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-blue-100 bg-blue-50`}
    >
      {user?.profilePicture ? (
        <img
          src={user.profilePicture}
          alt="Profile"
          className="h-full w-full object-cover"
        />
      ) : (
        <UserCircle className="h-7 w-7 text-blue-600" />
      )}
    </div>
  );

  // Notification Dropdown
  const NotificationDropdown = () => (
    <div className="absolute right-0 top-full z-50 mt-3 w-[340px] max-w-[90vw] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
        <div>
          <h3 className="font-bold text-gray-900">Notifications</h3>
          <p className="mt-1 text-xs text-gray-500">
            {unreadCount} unread notifications
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllAsRead}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            Mark all as read
          </button>
        )}
      </div>

      <div className="max-h-96 overflow-y-auto">
        {notificationLoading ? (
          <div className="p-8 text-center text-sm text-gray-500">
            Loading notifications...
          </div>
        ) : notifications.length === 0 ? (
          <div className="p-8 text-center">
            <Bell className="mx-auto mb-3 text-gray-300" size={32} />
            <p className="font-semibold text-gray-700">
              No notifications yet
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Your notifications will appear here.
            </p>
          </div>
        ) : (
          notifications.slice(0, 5).map((notification) => (
            <button
              type="button"
              key={notification._id}
              onClick={() => handleNotificationClick(notification)}
              className={`w-full border-b border-gray-100 px-4 py-4 text-left transition hover:bg-blue-50 ${
                !notification.isRead ? "bg-blue-50/60" : "bg-white"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 shrink-0">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100">
                    <Bell size={17} className="text-blue-600" />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-relaxed text-gray-800">
                    {notification.message}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    {new Date(notification.createdAt).toLocaleString(
                      "en-IN",
                      {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )}
                  </p>
                </div>

                {!notification.isRead && (
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600" />
                )}
              </div>
            </button>
          ))
        )}
      </div>

      <Link
        to="/notifications"
        onClick={closeMenu}
        className="flex items-center justify-center gap-2 px-4 py-4 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
      >
        <CheckCheck size={17} />
        View All Notifications
      </Link>
    </div>
  );

  // Notification Bell
  const NotificationBell = () => (
    <div className="relative" ref={notificationRef}>
      <button
        type="button"
        onClick={() => {
          setNotificationOpen((prev) => !prev);
          setDropdownOpen(false);
        }}
        aria-label="Open notifications"
        aria-expanded={notificationOpen}
        className="relative rounded-xl p-3 text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
      >
        <Bell size={22} />

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {notificationOpen && <NotificationDropdown />}
    </div>
  );

  // Admin Navigation Links
  const AdminNavigation = ({ mobile = false }) => {
    const linkClass = mobile
      ? "flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
      : adminLinkClass;

    return (
      <>
        <NavLink
          to="/admin-dashboard"
          end
          onClick={mobile ? closeMenu : undefined}
          className={linkClass}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/users"
          onClick={mobile ? closeMenu : undefined}
          className={linkClass}
        >
          <Users size={18} />
          Manage Users
        </NavLink>

        <NavLink
          to="/admin/jobs"
          onClick={mobile ? closeMenu : undefined}
          className={linkClass}
        >
          <BriefcaseBusiness size={18} />
          Manage Jobs
        </NavLink>

        <NavLink
          to="/admin/applications"
          onClick={mobile ? closeMenu : undefined}
          className={linkClass}
        >
          <ClipboardList size={18} />
          Applications
        </NavLink>
      </>
    );
  };

  // Profile Dropdown
  const ProfileDropdown = () => (
    <div
      className="relative"
      ref={dropdownRef}
    >
      <button
        type="button"
        onClick={() => {
          setDropdownOpen((prev) => !prev);
          setNotificationOpen(false);
        }}
        aria-expanded={dropdownOpen}
        aria-label="Open user menu"
        className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-gray-50"
      >
        <ProfileAvatar size="w-10 h-10" />

        <div className="max-w-32 text-left">
          <p className="truncate font-semibold text-gray-800">
            {user.name || "Welcome"}
          </p>
          <p className="text-xs capitalize text-gray-500">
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

      {dropdownOpen && (
        <div className="absolute right-0 top-full z-50 mt-3 w-64 rounded-2xl border border-gray-200 bg-white py-3 shadow-xl">
          <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3">
            <ProfileAvatar size="w-11 h-11" />

            <div className="min-w-0">
              <p className="truncate font-semibold text-gray-900">
                {user.name || "User"}
              </p>
              <p className="text-xs capitalize text-gray-500">
                {user.role}
              </p>
            </div>
          </div>

          <NavLink
            to="/profile"
            onClick={closeMenu}
            className={({ isActive }) =>
              `mx-2 flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`
            }
          >
            <UserCircle size={19} />
            My Profile
          </NavLink>

          <NavLink
            to="/notifications"
            onClick={closeMenu}
            className={({ isActive }) =>
              `mx-2 flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`
            }
          >
            <Bell size={19} />
            Notifications

            {unreadCount > 0 && (
              <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
                {unreadCount}
              </span>
            )}
          </NavLink>

          {isJobseeker && (
            <NavLink
              to="/my-applications"
              onClick={closeMenu}
              className={({ isActive }) =>
                `mx-2 flex items-center gap-3 rounded-lg px-4 py-3 transition ${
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

          {isRecruiter && (
            <NavLink
              to="/recruiter-dashboard"
              onClick={closeMenu}
              className={({ isActive }) =>
                `mx-2 flex items-center gap-3 rounded-lg px-4 py-3 transition ${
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

          {isAdmin && (
            <div className="mx-2 mt-2 border-t border-gray-100 pt-2">
              <p className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                Admin Panel
              </p>

              <NavLink
                to="/admin-dashboard"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <ShieldCheck size={19} />
                Admin Dashboard
              </NavLink>
            </div>
          )}

          <div className="my-2 border-t border-gray-100" />

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-6 py-3 text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      )}
    </div>
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">

          {/* Logo */}
          <Link
            to={isAdmin ? "/admin-dashboard" : "/"}
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2"
          >
            <BriefcaseBusiness
              size={32}
              className="shrink-0 text-blue-600"
            />

            <span className="text-2xl font-bold text-gray-900">
              Job<span className="text-blue-600">City</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 lg:flex">
            {isAdmin ? (
              <AdminNavigation />
            ) : (
              <>
                <NavLink to="/" className={navLinkClass}>
                  Home
                </NavLink>

                <NavLink to="/jobs" className={navLinkClass}>
                  Find Jobs
                </NavLink>

                {isJobseeker && (
                  <NavLink to="/my-applications" className={navLinkClass}>
                    My Applications
                  </NavLink>
                )}

                {isRecruiter && (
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
                        `${navLinkClass({ isActive })} flex items-center gap-2`
                      }
                    >
                      <FileText size={19} />
                      Post a Job
                    </NavLink>
                  </>
                )}
              </>
            )}
          </div>

          {/* Desktop Authentication */}
          <div className="hidden shrink-0 items-center gap-3 md:flex">
            {user ? (
              <>
                <NotificationBell />
                <ProfileDropdown />
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="font-semibold text-gray-700 transition hover:text-blue-600"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="flex flex-col gap-5 border-t border-gray-100 py-5 md:hidden">
            {isAdmin ? (
              <>
                <div className="mb-1 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-400">
                  <ShieldCheck size={18} />
                  Admin Navigation
                </div>

                <AdminNavigation mobile />
              </>
            ) : (
              <>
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

                {isJobseeker && (
                  <NavLink
                    to="/my-applications"
                    onClick={closeMenu}
                    className={navLinkClass}
                  >
                    My Applications
                  </NavLink>
                )}

                {isRecruiter && (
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
              </>
            )}

            <hr className="border-gray-200" />

            {user ? (
              <>
                {/* Mobile Notifications */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <NotificationBell />
                    <span className="text-sm font-medium text-gray-700">
                      Notifications
                    </span>
                  </div>

                  <Link
                    to="/notifications"
                    onClick={closeMenu}
                    className="text-sm font-semibold text-blue-600"
                  >
                    View All
                  </Link>
                </div>

                {/* Mobile User Information */}
                <div className="flex items-center gap-3">
                  <ProfileAvatar size="w-12 h-12" />

                  <div>
                    <p className="font-semibold text-gray-900">
                      {user.name || "Welcome"}
                    </p>
                    <p className="text-sm capitalize text-gray-500">
                      {user.role}
                    </p>
                  </div>
                </div>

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

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-50 py-3 font-semibold text-red-600 transition hover:bg-red-100"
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
                  className="rounded-xl bg-blue-600 py-3 text-center font-semibold text-white"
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
