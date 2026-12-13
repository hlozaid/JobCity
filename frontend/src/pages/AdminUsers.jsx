
import { useEffect, useState } from "react";
import api from "../services/api";
import {
  Users,
  Search,
  RefreshCw,
  Trash2,
  Eye,
  X,
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/users", {
        params: {
          search: search.trim(),
          role,
        },
      });

      setUsers(response.data.users || []);
    } catch (err) {
      console.error("Fetch Users Error:", err);
      setError(err.response?.data?.message || "Unable to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, role]);

  const viewUser = async (id) => {
    try {
      const response = await api.get(`/admin/users/${id}`);
      setSelectedUser(response.data.user);
    } catch (err) {
      alert(err.response?.data?.message || "Unable to fetch user details");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      setDeleting(true);

      await api.delete(`/admin/users/${deleteId}`);

      setUsers((prev) => prev.filter((user) => user._id !== deleteId));
      setDeleteId(null);
      setSelectedUser(null);
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete user");
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3">
              <Users className="h-7 w-7 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Manage Users
              </h1>
              <p className="text-sm text-gray-500">
                View and manage registered JobCity users
              </p>
            </div>
          </div>

          <button
            onClick={fetchUsers}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Users</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              {loading ? "..." : users.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Jobseekers</p>
            <h2 className="mt-2 text-2xl font-bold text-green-600">
              {loading ? "..." : users.filter((u) => u.role === "jobseeker").length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Recruiters</p>
            <h2 className="mt-2 text-2xl font-bold text-purple-600">
              {loading ? "..." : users.filter((u) => u.role === "recruiter").length}
            </h2>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-4 rounded-xl border bg-white p-4 shadow-sm sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="">All Users</option>
            <option value="jobseeker">Jobseekers</option>
            <option value="recruiter">Recruiters</option>
          </select>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {/* Users Table */}
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="border-b px-5 py-4">
            <h2 className="font-semibold text-gray-800">
              Registered Users ({users.length})
            </h2>
          </div>

          {loading ? (
            <div className="py-16 text-center text-gray-500">
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="py-16 text-center text-gray-500">
              <Users className="mx-auto mb-3 h-10 w-10 text-gray-300" />
              No users found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-4">User</th>
                    <th className="px-5 py-4">Role</th>
                    <th className="px-5 py-4">Joined</th>
                    <th className="px-5 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr key={user._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {user.profilePicture ? (
                            <img
                              src={user.profilePicture}
                              alt={user.name}
                              className="h-11 w-11 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                              <UserRound size={22} />
                            </div>
                          )}

                          <div>
                            <p className="font-semibold text-gray-800">
                              {user.name}
                            </p>
                            <p className="text-sm text-gray-500">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            user.role === "recruiter"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {formatDate(user.createdAt)}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => viewUser(user._id)}
                            title="View Details"
                            className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() => setDeleteId(user._id)}
                            title="Delete User"
                            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                User Details
              </h2>
              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-6 flex flex-col items-center">
              {selectedUser.profilePicture ? (
                <img
                  src={selectedUser.profilePicture}
                  alt={selectedUser.name}
                  className="h-24 w-24 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <UserRound size={40} />
                </div>
              )}

              <h3 className="mt-3 text-xl font-bold text-gray-900">
                {selectedUser.name}
              </h3>
              <span className="mt-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                {selectedUser.role}
              </span>
            </div>

            <div className="space-y-4">
              <Detail icon={<Mail size={18} />} label="Email" value={selectedUser.email} />
              <Detail icon={<Phone size={18} />} label="Phone" value={selectedUser.phone} />
              <Detail icon={<MapPin size={18} />} label="Location" value={selectedUser.location} />
              <Detail icon={<GraduationCap size={18} />} label="Education" value={selectedUser.education} />
              <Detail icon={<BriefcaseBusiness size={18} />} label="Experience" value={selectedUser.experience} />
            </div>

            {selectedUser.bio && (
              <div className="mt-5 rounded-lg bg-gray-50 p-4">
                <p className="mb-1 text-sm font-semibold text-gray-700">Bio</p>
                <p className="text-sm text-gray-600">{selectedUser.bio}</p>
              </div>
            )}

            {selectedUser.skills?.length > 0 && (
              <div className="mt-5">
                <p className="mb-2 text-sm font-semibold text-gray-700">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.skills.map((skill, index) => (
                    <span key={index} className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-5 text-xs text-gray-400">
              Joined: {formatDate(selectedUser.createdAt)}
            </p>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-full bg-red-100 p-3 text-red-600">
                <Trash2 size={22} />
              </div>
              <h2 className="text-lg font-bold text-gray-900">
                Delete User?
              </h2>
            </div>

            <p className="mb-6 text-sm text-gray-600">
              Are you sure? This permanently deletes the user and their
              related jobs, applications and notifications. This action
              cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete User"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-gray-400">{icon}</div>
      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-medium text-gray-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

export default AdminUsers;
