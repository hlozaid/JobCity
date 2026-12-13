
import { useEffect, useState, useRef } from "react";
import {
  UserCircle,
  Mail,
  Phone,
  BriefcaseBusiness,
  MapPin,
  GraduationCap,
  Code,
  FileText,
  Save,
  LoaderCircle,
  ImagePlus,
  Upload,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { updateUser } = useAuth();

  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    role: "",
    phone: "",
    location: "",
    bio: "",
    skills: "",
    education: "",
    experience: "",
  });

  const [profilePicture, setProfilePicture] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Change Password States
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (!selectedFile) {
      setPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  // Fetch Profile
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/profile");

      console.log("FETCH PROFILE RESPONSE:", response.data);

      const user = response.data.user;

      setProfile({
        name: user.name || "",
        email: user.email || "",
        role: user.role || "",
        phone: user.phone || "",
        location: user.location || "",
        bio: user.bio || "",
        skills: Array.isArray(user.skills) ? user.skills.join(", ") : "",
        education: user.education || "",
        experience: user.experience || "",
      });

      setProfilePicture(user.profilePicture || "");

      // Update Navbar and AuthContext user
      if (updateUser) {
        updateUser(user);
      }

      console.log("PROFILE PICTURE FROM DATABASE:", user.profilePicture);
    } catch (err) {
      console.error("Profile Error:", err);

      setError(err.response?.data?.message || "Unable to load profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Select Image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");
    setSuccess("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  // Upload Profile Picture
  const handleUploadPicture = async () => {
    if (!selectedFile) {
      setError("Please choose an image first.");
      return;
    }

    try {
      setUploading(true);
      setError("");
      setSuccess("");

      const formData = new FormData();
      formData.append("profilePicture", selectedFile);

      console.log("UPLOADING FILE:", selectedFile);

      const response = await api.post("/profile-picture/upload", formData);

      console.log("UPLOAD API FULL RESPONSE:", response.data);

      const updatedUser = response.data.user;

      console.log("UPDATED USER OBJECT:", updatedUser);
      console.log(
        "CLOUDINARY PROFILE PICTURE URL:",
        updatedUser?.profilePicture,
      );

      if (!updatedUser?.profilePicture) {
        console.error("ERROR: profilePicture URL missing in API response");

        throw new Error(
          "Profile picture URL was not returned by server. Check console.",
        );
      }

      setProfilePicture(updatedUser.profilePicture);

      if (updateUser) {
        updateUser(updatedUser);
        console.log("AUTH CONTEXT UPDATE CALLED:", updatedUser);
      } else {
        console.error("updateUser function not available!");
      }

      setSelectedFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setSuccess("Profile picture uploaded successfully!");
    } catch (err) {
      console.error("PROFILE PICTURE UPLOAD ERROR:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to upload profile picture.",
      );
    } finally {
      setUploading(false);
    }
  };

  // Save Profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const updatedData = {
        name: profile.name.trim(),
        phone: profile.phone.trim(),
        location: profile.location.trim(),
        bio: profile.bio.trim(),
        education: profile.education.trim(),
        experience: profile.experience.trim(),
        skills: profile.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      const response = await api.put("/profile", updatedData);

      console.log("PROFILE UPDATE RESPONSE:", response.data);

      const updatedUser = response.data.user;

      if (updateUser && updatedUser) {
        updateUser(updatedUser);
      }

      setProfile((prev) => ({
        ...prev,
        name: updatedUser.name || "",
        phone: updatedUser.phone || "",
        location: updatedUser.location || "",
        bio: updatedUser.bio || "",
        education: updatedUser.education || "",
        experience: updatedUser.experience || "",
        skills: Array.isArray(updatedUser.skills)
          ? updatedUser.skills.join(", ")
          : "",
      }));

      setSuccess("Profile updated successfully!");
    } catch (err) {
      console.error("Update Profile Error:", err);

      setError(err.response?.data?.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  // Change Password Input
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPasswordError("");
    setPasswordSuccess("");
  };

  // Change Password
  const handleChangePassword = async (e) => {
    e.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      setPasswordError("Please fill in all password fields.");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError("New password and confirm password do not match.");
      return;
    }

    if (passwordData.currentPassword === passwordData.newPassword) {
      setPasswordError(
        "New password must be different from your current password.",
      );
      return;
    }

    try {
      setChangingPassword(true);

      const response = await api.put("/auth/change-password", {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      setPasswordSuccess(
        response.data.message || "Password changed successfully!",
      );

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      console.error("Change Password Error:", err);

      setPasswordError(
        err.response?.data?.message ||
          "Unable to change password. Please try again.",
      );
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoaderCircle size={35} className="animate-spin text-blue-600" />
      </div>
    );
  }

  const inputClass =
    "w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <p className="text-blue-600 font-semibold text-sm">
            ACCOUNT SETTINGS
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
            My Profile
          </h1>

          <p className="text-gray-500 mt-3">
            Manage your personal and professional information.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          {/* Profile Header */}
          <div className="bg-blue-600 px-6 py-8 sm:p-9 text-white">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white/30 bg-white/20 flex items-center justify-center shrink-0">
                {preview || profilePicture ? (
                  <img
                    src={preview || profilePicture}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserCircle size={55} />
                )}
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

          {/* Profile Picture Upload */}
          <div className="p-6 sm:p-9 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-5">
              Profile Picture
            </h3>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-gray-100 bg-gray-100 flex items-center justify-center shrink-0">
                {preview || profilePicture ? (
                  <img
                    src={preview || profilePicture}
                    alt="Profile Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserCircle size={75} className="text-gray-400" />
                )}
              </div>

              <div className="flex-1 w-full">
                <p className="text-sm text-gray-600 mb-4">
                  Upload a profile picture to personalize your JobCity account.
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition disabled:opacity-50"
                  >
                    <ImagePlus size={18} />
                    Choose Image
                  </button>

                  <button
                    type="button"
                    onClick={handleUploadPicture}
                    disabled={!selectedFile || uploading}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploading ? (
                      <>
                        <LoaderCircle size={18} className="animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload size={18} />
                        Upload Picture
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-gray-400 mt-3">
                  JPG, PNG, WEBP supported. Maximum size: 5 MB.
                </p>

                {selectedFile && (
                  <p className="text-sm text-blue-600 mt-2 font-medium">
                    Selected: {selectedFile.name}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-9">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 mb-6">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-4 mb-6">
                {success}
              </div>
            )}

            <div className="space-y-6">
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
                    className={`${inputClass} pl-12`}
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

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
                    className={`${inputClass} pl-12 bg-gray-100 text-gray-500 cursor-not-allowed`}
                  />
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Email address cannot be changed here.
                </p>
              </div>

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
                    className={`${inputClass} pl-12`}
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Location
                </label>

                <div className="relative">
                  <MapPin
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="location"
                    value={profile.location}
                    onChange={handleChange}
                    className={`${inputClass} pl-12`}
                    placeholder="Enter your city and state"
                  />
                </div>
              </div>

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
                    className={`${inputClass} pl-12 bg-gray-100 text-gray-500 capitalize cursor-not-allowed`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  About Me
                </label>

                <textarea
                  name="bio"
                  value={profile.bio}
                  onChange={handleChange}
                  rows={4}
                  maxLength={500}
                  className={`${inputClass} resize-none`}
                  placeholder="Write something about yourself..."
                />

                <p className="text-xs text-gray-400 mt-2">
                  Maximum 500 characters.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Skills
                </label>

                <div className="relative">
                  <Code
                    size={19}
                    className="absolute left-4 top-4 text-gray-400"
                  />

                  <textarea
                    name="skills"
                    value={profile.skills}
                    onChange={handleChange}
                    rows={3}
                    className={`${inputClass} pl-12 resize-none`}
                    placeholder="React, Node.js, MongoDB, JavaScript"
                  />
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Separate multiple skills using commas.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Education
                </label>

                <div className="relative">
                  <GraduationCap
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="education"
                    value={profile.education}
                    onChange={handleChange}
                    className={`${inputClass} pl-12`}
                    placeholder="Example: MCA, BCA"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Experience
                </label>

                <div className="relative">
                  <FileText
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="experience"
                    value={profile.experience}
                    onChange={handleChange}
                    className={`${inputClass} pl-12`}
                    placeholder="Example: Fresher / 1 Year"
                  />
                </div>
              </div>
            </div>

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

        {/* Change Password Card */}
        <div className="mt-8 bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 sm:p-9 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <LockKeyhole size={24} className="text-blue-600" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Change Password
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Update your account password securely.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleChangePassword} className="p-6 sm:p-9">
            {passwordError && (
              <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
                <AlertCircle size={20} className="shrink-0 mt-0.5" />
                <p className="text-sm">{passwordError}</p>
              </div>
            )}

            {passwordSuccess && (
              <div className="flex items-start gap-3 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-6">
                <CheckCircle size={20} className="shrink-0 mt-0.5" />
                <p className="text-sm">{passwordSuccess}</p>
              </div>
            )}

            <div className="space-y-5">
              {/* Current Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Current Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    autoComplete="current-password"
                    required
                    className={`${inputClass} pl-11 pr-12`}
                    placeholder="Enter current password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowCurrentPassword((prev) => !prev)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    aria-label={
                      showCurrentPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showCurrentPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  New Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showNewPassword ? "text" : "password"}
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                    className={`${inputClass} pl-11 pr-12`}
                    placeholder="Enter new password"
                  />

                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    aria-label={
                      showNewPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showNewPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Password must contain at least 8 characters.
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm New Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    autoComplete="new-password"
                    required
                    className={`${inputClass} pl-11 pr-12`}
                    placeholder="Confirm your new password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={changingPassword}
              className="w-full mt-8 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {changingPassword ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Changing Password...
                </>
              ) : (
                <>
                  <LockKeyhole size={19} />
                  Change Password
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
