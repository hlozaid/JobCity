
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  BriefcaseBusiness,
  Plus,
  X,
} from "lucide-react";

import api from "../services/api";

function PostJob() {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditMode = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState("");
  const [skillInput, setSkillInput] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    salary: "",
    jobType: "Full-time",
    experienceLevel: "Fresher",
    skills: [],
  });

  // Fetch existing job when editing
  useEffect(() => {
    const fetchJob = async () => {
      try {
        setFetching(true);
        setError("");

        const response = await api.get(`/jobs/${id}`);

        const job = response.data.job || response.data;

        setFormData({
          title: job.title || "",
          company: job.company || "",
          description: job.description || "",
          location: job.location || "",
          salary: job.salary ?? "",
          jobType: job.jobType || "Full-time",
          experienceLevel: job.experienceLevel || "Fresher",
          skills: job.skills || [],
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load job details."
        );
      } finally {
        setFetching(false);
      }
    };

    if (isEditMode) {
      fetchJob();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addSkill = () => {
    const skill = skillInput.trim();

    if (
      skill &&
      !formData.skills.some(
        (item) => item.toLowerCase() === skill.toLowerCase()
      )
    ) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, skill],
      }));
    }

    setSkillInput("");
  };

  const removeSkill = (skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter(
        (skill) => skill !== skillToRemove
      ),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const jobData = {
        ...formData,
        salary: Number(formData.salary),
      };

      if (isEditMode) {
        await api.put(`/jobs/${id}`, jobData);
        alert("Job updated successfully!");
      } else {
        await api.post("/jobs", jobData);
        alert("Job posted successfully!");
      }

      navigate("/recruiter-dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        `Unable to ${isEditMode ? "update" : "post"} job. Please try again.`
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

  if (fetching) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600 font-medium">
          Loading job details...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-xl">
              <BriefcaseBusiness
                className="text-blue-600"
                size={28}
              />
            </div>

            <div>
              <p className="text-blue-600 font-semibold text-sm">
                RECRUITER PORTAL
              </p>

              <h1 className="text-3xl font-bold text-gray-900">
                {isEditMode ? "Edit Job" : "Post a New Job"}
              </h1>
            </div>
          </div>

          <p className="text-gray-500 mt-4">
            {isEditMode
              ? "Update your job details and save the changes."
              : "Find the right candidate by publishing your job opportunity."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Job Title *
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. MERN Stack Developer"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Company Name *
              </label>

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Enter company name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Location *
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Noida, Delhi"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Monthly Salary (₹) *
              </label>

              <input
                type="number"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="e.g. 35000"
                min="1"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Job Type *
              </label>

              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Experience Level *
              </label>

              <select
                name="experienceLevel"
                value={formData.experienceLevel}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Fresher">Fresher</option>
                <option value="Junior">Junior</option>
                <option value="Mid-level">Mid-level</option>
                <option value="Senior">Senior</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Job Description *
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the job role, responsibilities and requirements..."
              rows={6}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Required Skills
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="e.g. React, Node.js"
                className={inputClass}
              />

              <button
                type="button"
                onClick={addSkill}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-xl"
              >
                <Plus size={22} />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              {formData.skills.map((skill) => (
                <span
                  key={skill}
                  className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium"
                >
                  {skill}

                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                  >
                    <X size={15} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {error && (
            <p className="bg-red-50 text-red-600 p-4 rounded-xl text-sm">
              {error}
            </p>
          )}

          <div className="border-t border-gray-200 pt-6">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-4 rounded-xl transition"
            >
              {loading
                ? isEditMode
                  ? "Updating Job..."
                  : "Publishing Job..."
                : isEditMode
                  ? "Update Job"
                  : "Publish Job"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PostJob;
