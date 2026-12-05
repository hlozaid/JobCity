import { useEffect, useState } from "react";
import {
  UserCircle,
  Mail,
  Phone,
  BriefcaseBusiness,
  Save,
  LoaderCircle,
} from "lucide-react";

import api from "../services/api";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    role: "",
    phone: "",
    skills: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch Profile
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/auth/profile");
      const user = response.data.user;

      setProfile({
        name: user.name || "",
        email: user.email || "",
        role: user.role || "",
        phone: user.phone || "",
        skills: Array.isArray(user.skills)
          ? user.skills.join(", ")
          : "",
      });
    } catch (err) {
      console.error("Profile Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load profile."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update Profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const updatedData = {
        name: profile.name,
        phone: profile.phone,
        skills: profile.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      const response = await api.put(
        "/auth/profile",
        updatedData
      );

      const updatedUser = response.data.user;

      setProfile((prev) => ({
        ...prev,
        name: updatedUser.name,
        phone: updatedUser.phone || "",
        skills: updatedUser.skills?.join(", ") || "",
      }));

      setSuccess("Profile updated successfully!");
    } catch (err) {
      console.error("Update Profile Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoaderCircle
          size={35}
          className="animate-spin text-blue-600"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-blue-600 font-semibold text-sm">
            ACCOUNT SETTINGS
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
            My Profile
          </h1>

          <p className="text-gray-500 mt-3">
            View and manage your personal information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">

          {/* Profile Header */}
          <div className="bg-blue-600 px-6 py-8 sm:p-9 text-white">
            <div className="flex items-center gap-4">

              <div className="bg-white/20 rounded-full p-3">
                <UserCircle size={45} />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  {profile.name || "User"}
                </h2>

                <p className="text-blue-100 capitalize mt-1">
                  {profile.role}
                </p>
              </div>

            </div>
          </div>

          {/* Profile Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-9">

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 mb-6">
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-4 mb-6">
                {success}
              </div>
            )}

            <div className="space-y-6">

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <UserCircle
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    value={profile.email}
                    readOnly
                    className="w-full border border-gray-200 bg-gray-100 text-gray-500 rounded-xl pl-12 pr-4 py-3 outline-none cursor-not-allowed"
                  />
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Email address cannot be changed here.
                </p>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Account Type
                </label>

                <div className="relative">
                  <BriefcaseBusiness
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={profile.role}
                    readOnly
                    className="w-full border border-gray-200 bg-gray-100 text-gray-500 rounded-xl pl-12 pr-4 py-3 outline-none cursor-not-allowed capitalize"
                  />
                </div>
              </div>

              {/* Skills */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Skills
                </label>

                <textarea
                  name="skills"
                  value={profile.skills}
                  onChange={handleChange}
                  rows={4}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Example: React, Node.js, MongoDB, JavaScript"
                />

                <p className="text-xs text-gray-400 mt-2">
                  Separate multiple skills using commas.
                </p>
              </div>

            </div>

            {/* Save Button */}
            <button
              type="submit"
              disabled={saving}
              className="w-full mt-8 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold transition disabled:opacity-60"
            >
              {saving ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={19} />
                  Save Changes
                </>
              )}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;