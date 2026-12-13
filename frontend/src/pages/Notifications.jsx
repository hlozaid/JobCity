
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  CheckCheck,
  BriefcaseBusiness,
  CheckCircle,
  XCircle,
  Clock,
  Loader2,
} from "lucide-react";
import api from "../services/api";

function Notifications() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/notifications");

      setNotifications(
        response.data.notifications ||
          response.data.data?.notifications ||
          []
      );
    } catch (err) {
      console.error("Notifications Error:", err);
      setError(
        err.response?.data?.message || "Failed to load notifications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);

      setNotifications((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, isRead: true } : item
        )
      );
    } catch (err) {
      console.error("Mark as read error:", err);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.put("/notifications/read-all");

      setNotifications((prev) =>
        prev.map((item) => ({ ...item, isRead: true }))
      );
    } catch (err) {
      console.error("Mark all as read error:", err);
    }
  };

  const handleNotificationClick = async (notification) => {
    if (!notification.isRead) {
      await markAsRead(notification._id);
    }

    if (notification.relatedJob?._id) {
      navigate(`/jobs/${notification.relatedJob._id}`);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "application_accepted":
        return <CheckCircle className="text-green-600" size={22} />;

      case "application_rejected":
        return <XCircle className="text-red-500" size={22} />;

      case "new_application":
        return <BriefcaseBusiness className="text-blue-600" size={22} />;

      default:
        return <Bell className="text-indigo-600" size={22} />;
    }
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="flex items-center gap-3 text-2xl font-bold text-gray-900 sm:text-3xl">
              <Bell className="text-indigo-600" />
              Notifications
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Stay updated with your job activities.
            </p>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              <CheckCheck size={18} />
              Mark all as read
            </button>
          )}
        </div>

        <div className="mb-5 rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-600">
            You have{" "}
            <span className="font-bold text-indigo-600">
              {unreadCount}
            </span>{" "}
            unread notification{unreadCount !== 1 ? "s" : ""}.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-indigo-600" size={32} />
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
            <p className="text-red-600">{error}</p>

            <button
              onClick={fetchNotifications}
              className="mt-4 rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
            >
              Try Again
            </button>
          </div>
        ) : notifications.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <Bell className="mx-auto mb-4 text-gray-300" size={48} />

            <h2 className="text-lg font-semibold text-gray-800">
              No notifications yet
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Your job activity updates will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification._id}
                onClick={() => handleNotificationClick(notification)}
                className={`flex cursor-pointer items-start gap-4 rounded-xl border p-5 transition hover:shadow-md ${
                  notification.isRead
                    ? "border-gray-200 bg-white"
                    : "border-indigo-100 bg-indigo-50/60"
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                  {getIcon(notification.type)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <p className="text-sm font-semibold text-gray-900">
                      {notification.message}
                    </p>

                    {!notification.isRead && (
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-indigo-600" />
                    )}
                  </div>

                  {notification.relatedJob?.title && (
                    <p className="mt-1 text-sm text-gray-500">
                      {notification.relatedJob.title}
                      {notification.relatedJob.company
                        ? ` • ${notification.relatedJob.company}`
                        : ""}
                    </p>
                  )}

                  <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock size={13} />
                    {formatDate(notification.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
