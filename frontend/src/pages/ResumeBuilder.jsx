
import { useEffect, useState } from "react";
import api from "../services/api";

import {
  UserRound,
  GraduationCap,
  BriefcaseBusiness,
  Code,
  Award,
  FileText,
  Plus,
  Trash2,
  Save,
  LoaderCircle,
  Eye,
  EyeOff,
  Download,
} from "lucide-react";

const ResumeBuilder = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const [resume, setResume] = useState({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      linkedIn: "",
      github: "",
      portfolio: "",
    },
    professionalSummary: "",
    skills: [],
    education: [],
    experience: [],
    projects: [],
    certifications: [],
  });

  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const { data } = await api.get("/resume");

        if (data.resume) {
          setResume({
            personalInfo: {
              fullName: "",
              email: "",
              phone: "",
              location: "",
              linkedIn: "",
              github: "",
              portfolio: "",
              ...data.resume.personalInfo,
            },
            professionalSummary:
              data.resume.professionalSummary || "",
            skills: data.resume.skills || [],
            education: data.resume.education || [],
            experience: data.resume.experience || [],
            projects: data.resume.projects || [],
            certifications: data.resume.certifications || [],
          });
        }
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to load resume"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, []);

  const updatePersonalInfo = (field, value) => {
    setResume((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value,
      },
    }));
  };

  const updateField = (field, value) => {
    setResume((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addItem = (field, item) => {
    setResume((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), item],
    }));
  };

  const updateItem = (field, index, key, value) => {
    setResume((prev) => ({
      ...prev,
      [field]: (prev[field] || []).map((item, i) =>
        i === index ? { ...item, [key]: value } : item
      ),
    }));
  };

  const removeItem = (field, index) => {
    setResume((prev) => ({
      ...prev,
      [field]: (prev[field] || []).filter((_, i) => i !== index),
    }));
  };

  const addSkill = () => {
    const skill = skillInput.trim();

    if (!skill) return;

    if (
      resume.skills.some(
        (item) => item.toLowerCase() === skill.toLowerCase()
      )
    ) {
      setSkillInput("");
      return;
    }

    updateField("skills", [...resume.skills, skill]);
    setSkillInput("");
  };

  const removeSkill = (index) => {
    updateField(
      "skills",
      resume.skills.filter((_, i) => i !== index)
    );
  };

  const saveResume = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      await api.post("/resume", resume);
      setMessage("Resume saved successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to save resume"
      );
    } finally {
      setSaving(false);
    }
  };

  // Download Resume as PDF
  const downloadPDF = () => {
    if (!showPreview) {
      setShowPreview(true);

      setTimeout(() => {
        window.print();
      }, 300);

      return;
    }

    window.print();
  };

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

  const sectionClass =
    "bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-5";

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoaderCircle className="animate-spin" size={32} />
      </div>
    );
  }

  const info = resume.personalInfo || {};

  const previewLink = (url) =>
    url?.startsWith("http") ? url : `https://${url}`;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Resume Builder
            </h1>
            <p className="text-gray-600 mt-2">
              Create and manage your professional resume.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowPreview((prev) => !prev)}
            className="bg-gray-900 text-white px-5 py-3 rounded-lg hover:bg-gray-800 flex items-center justify-center gap-2"
          >
            {showPreview ? <EyeOff size={19} /> : <Eye size={19} />}
            {showPreview ? "Hide Preview" : "Preview Resume"}
          </button>
        </div>

        {message && (
          <div className="p-4 rounded-lg bg-blue-50 text-blue-700 print:hidden">
            {message}
          </div>
        )}

        {/* Resume Form */}
        <form
          onSubmit={saveResume}
          className="space-y-8 print:hidden"
        >

          {/* Personal Information */}
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <UserRound className="text-blue-600" />
              Personal Information
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                ["fullName", "Full Name"],
                ["email", "Email Address"],
                ["phone", "Phone Number"],
                ["location", "Location"],
                ["linkedIn", "LinkedIn URL"],
                ["github", "GitHub URL"],
                ["portfolio", "Portfolio URL"],
              ].map(([field, label]) => (
                <input
                  key={field}
                  className={inputClass}
                  placeholder={label}
                  value={info[field] || ""}
                  onChange={(e) =>
                    updatePersonalInfo(field, e.target.value)
                  }
                />
              ))}
            </div>
          </section>

          {/* Professional Summary */}
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FileText className="text-blue-600" />
              Professional Summary
            </h2>

            <textarea
              className={inputClass}
              rows="5"
              maxLength="1000"
              placeholder="Write a short professional summary..."
              value={resume.professionalSummary}
              onChange={(e) =>
                updateField("professionalSummary", e.target.value)
              }
            />
          </section>

          {/* Skills */}
          <section className={sectionClass}>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Code className="text-blue-600" />
              Skills
            </h2>

            <div className="flex gap-3">
              <input
                className={inputClass}
                placeholder="Enter a skill"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
              />

              <button
                type="button"
                onClick={addSkill}
                className="bg-blue-600 text-white px-5 rounded-lg hover:bg-blue-700"
              >
                <Plus />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg flex items-center gap-2"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(index)}
                  >
                    <Trash2 size={15} />
                  </button>
                </span>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className={sectionClass}>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <GraduationCap className="text-blue-600" />
                Education
              </h2>

              <button
                type="button"
                onClick={() =>
                  addItem("education", {
                    degree: "",
                    institution: "",
                    startYear: "",
                    endYear: "",
                    grade: "",
                    description: "",
                  })
                }
                className="text-blue-600 flex items-center gap-1"
              >
                <Plus size={18} /> Add
              </button>
            </div>

            {resume.education.map((item, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <h3 className="font-medium">Education {index + 1}</h3>
                  <button
                    type="button"
                    onClick={() => removeItem("education", index)}
                    className="text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    ["degree", "Degree"],
                    ["institution", "Institution"],
                    ["startYear", "Start Year"],
                    ["endYear", "End Year"],
                    ["grade", "Grade / CGPA"],
                  ].map(([key, placeholder]) => (
                    <input
                      key={key}
                      className={inputClass}
                      placeholder={placeholder}
                      value={item[key] || ""}
                      onChange={(e) =>
                        updateItem("education", index, key, e.target.value)
                      }
                    />
                  ))}
                </div>

                <textarea
                  className={inputClass}
                  placeholder="Description (optional)"
                  value={item.description || ""}
                  onChange={(e) =>
                    updateItem("education", index, "description", e.target.value)
                  }
                />
              </div>
            ))}
          </section>

          {/* Experience */}
          <section className={sectionClass}>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <BriefcaseBusiness className="text-blue-600" />
                Work Experience
              </h2>

              <button
                type="button"
                onClick={() =>
                  addItem("experience", {
                    jobTitle: "",
                    company: "",
                    location: "",
                    startDate: "",
                    endDate: "",
                    currentlyWorking: false,
                    description: "",
                  })
                }
                className="text-blue-600 flex items-center gap-1"
              >
                <Plus size={18} /> Add
              </button>
            </div>

            {resume.experience.map((item, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <h3 className="font-medium">Experience {index + 1}</h3>
                  <button
                    type="button"
                    onClick={() => removeItem("experience", index)}
                    className="text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    ["jobTitle", "Job Title"],
                    ["company", "Company"],
                    ["location", "Location"],
                    ["startDate", "Start Date"],
                    ["endDate", "End Date"],
                  ].map(([key, placeholder]) => (
                    <input
                      key={key}
                      className={inputClass}
                      placeholder={placeholder}
                      value={item[key] || ""}
                      onChange={(e) =>
                        updateItem("experience", index, key, e.target.value)
                      }
                    />
                  ))}
                </div>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={item.currentlyWorking || false}
                    onChange={(e) =>
                      updateItem(
                        "experience",
                        index,
                        "currentlyWorking",
                        e.target.checked
                      )
                    }
                  />
                  Currently working here
                </label>

                <textarea
                  className={inputClass}
                  rows="3"
                  placeholder="Describe your responsibilities..."
                  value={item.description || ""}
                  onChange={(e) =>
                    updateItem("experience", index, "description", e.target.value)
                  }
                />
              </div>
            ))}
          </section>

          {/* Projects */}
          <section className={sectionClass}>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Code className="text-blue-600" />
                Projects
              </h2>

              <button
                type="button"
                onClick={() =>
                  addItem("projects", {
                    title: "",
                    technologies: [],
                    projectLink: "",
                    description: "",
                  })
                }
                className="text-blue-600 flex items-center gap-1"
              >
                <Plus size={18} /> Add
              </button>
            </div>

            {resume.projects.map((item, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <h3 className="font-medium">Project {index + 1}</h3>
                  <button
                    type="button"
                    onClick={() => removeItem("projects", index)}
                    className="text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <input
                  className={inputClass}
                  placeholder="Project Title"
                  value={item.title || ""}
                  onChange={(e) =>
                    updateItem("projects", index, "title", e.target.value)
                  }
                />

                <input
                  className={inputClass}
                  placeholder="Technologies (comma separated)"
                  value={(item.technologies || []).join(", ")}
                  onChange={(e) =>
                    updateItem(
                      "projects",
                      index,
                      "technologies",
                      e.target.value.split(",").map((v) => v.trim()).filter(Boolean)
                    )
                  }
                />

                <input
                  className={inputClass}
                  placeholder="Project URL"
                  value={item.projectLink || ""}
                  onChange={(e) =>
                    updateItem("projects", index, "projectLink", e.target.value)
                  }
                />

                <textarea
                  className={inputClass}
                  rows="3"
                  placeholder="Project Description"
                  value={item.description || ""}
                  onChange={(e) =>
                    updateItem("projects", index, "description", e.target.value)
                  }
                />
              </div>
            ))}
          </section>

          {/* Certifications */}
          <section className={sectionClass}>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Award className="text-blue-600" />
                Certifications
              </h2>

              <button
                type="button"
                onClick={() =>
                  addItem("certifications", {
                    name: "",
                    organization: "",
                    year: "",
                  })
                }
                className="text-blue-600 flex items-center gap-1"
              >
                <Plus size={18} /> Add
              </button>
            </div>

            {resume.certifications.map((item, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <h3 className="font-medium">Certification {index + 1}</h3>
                  <button
                    type="button"
                    onClick={() => removeItem("certifications", index)}
                    className="text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-3">
                  {[
                    ["name", "Certificate Name"],
                    ["organization", "Organization"],
                    ["year", "Year"],
                  ].map(([key, placeholder]) => (
                    <input
                      key={key}
                      className={inputClass}
                      placeholder={placeholder}
                      value={item[key] || ""}
                      onChange={(e) =>
                        updateItem("certifications", index, key, e.target.value)
                      }
                    />
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* Save Button */}
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 disabled:opacity-60"
          >
            {saving ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <Save size={20} />
            )}
            {saving ? "Saving Resume..." : "Save Resume"}
          </button>
        </form>

        {/* Download PDF Button */}
        {showPreview && (
          <div className="flex justify-end print:hidden">
            <button
              type="button"
              onClick={downloadPDF}
              className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 flex items-center gap-2"
            >
              <Download size={19} />
              Download PDF
            </button>
          </div>
        )}

        {/* Live Resume Preview */}
        {showPreview && (
          <section className="resume-print-area bg-white border border-gray-300 shadow-lg rounded-lg p-6 md:p-10 mt-8">

            {/* Personal Details */}
            <div className="text-center border-b-2 border-gray-800 pb-5">
              <h1 className="text-3xl font-bold uppercase text-gray-900">
                {info.fullName || "Your Name"}
              </h1>

              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-3 text-sm text-gray-600">
                {[info.email, info.phone, info.location]
                  .filter(Boolean)
                  .map((item, index) => (
                    <span key={index}>{item}</span>
                  ))}
              </div>

              <div className="flex flex-wrap justify-center gap-4 mt-3 text-sm">
                {[
                  ["LinkedIn", info.linkedIn],
                  ["GitHub", info.github],
                  ["Portfolio", info.portfolio],
                ]
                  .filter(([, url]) => url)
                  .map(([label, url]) => (
                    <a
                      key={label}
                      href={previewLink(url)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-700 underline"
                    >
                      {label}
                    </a>
                  ))}
              </div>
            </div>

            {/* Summary */}
            {resume.professionalSummary && (
              <div className="mt-6">
                <h2 className="text-lg font-bold uppercase border-b border-gray-400 pb-1">
                  Professional Summary
                </h2>
                <p className="text-sm text-gray-700 mt-3 whitespace-pre-line">
                  {resume.professionalSummary}
                </p>
              </div>
            )}

            {/* Skills */}
            {resume.skills.length > 0 && (
              <div className="mt-6">
                <h2 className="text-lg font-bold uppercase border-b border-gray-400 pb-1">
                  Technical Skills
                </h2>
                <p className="text-sm text-gray-700 mt-3">
                  {resume.skills.join(" • ")}
                </p>
              </div>
            )}

            {/* Experience */}
            {resume.experience.some((item) => item.jobTitle || item.company) && (
              <div className="mt-6">
                <h2 className="text-lg font-bold uppercase border-b border-gray-400 pb-1">
                  Work Experience
                </h2>

                {resume.experience
                  .filter((item) => item.jobTitle || item.company)
                  .map((item, index) => (
                    <div key={index} className="mt-4">
                      <div className="flex flex-wrap justify-between gap-2">
                        <h3 className="font-semibold text-gray-900">
                          {item.jobTitle}
                        </h3>
                        <span className="text-sm text-gray-600">
                          {item.startDate}
                          {item.startDate &&
                            (item.endDate || item.currentlyWorking)
                            ? " - "
                            : ""}
                          {item.currentlyWorking ? "Present" : item.endDate}
                        </span>
                      </div>

                      <p className="text-sm font-medium text-gray-700">
                        {item.company}
                        {item.location ? ` | ${item.location}` : ""}
                      </p>

                      {item.description && (
                        <p className="text-sm text-gray-700 mt-2 whitespace-pre-line">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            )}

            {/* Education */}
            {resume.education.some((item) => item.degree || item.institution) && (
              <div className="mt-6">
                <h2 className="text-lg font-bold uppercase border-b border-gray-400 pb-1">
                  Education
                </h2>

                {resume.education
                  .filter((item) => item.degree || item.institution)
                  .map((item, index) => (
                    <div key={index} className="mt-4">
                      <div className="flex flex-wrap justify-between gap-2">
                        <h3 className="font-semibold text-gray-900">
                          {item.degree}
                        </h3>
                        <span className="text-sm text-gray-600">
                          {item.startYear}
                          {item.startYear && item.endYear ? " - " : ""}
                          {item.endYear}
                        </span>
                      </div>

                      <p className="text-sm text-gray-700">
                        {item.institution}
                        {item.grade ? ` | ${item.grade}` : ""}
                      </p>

                      {item.description && (
                        <p className="text-sm text-gray-700 mt-1">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            )}

            {/* Projects */}
            {resume.projects.some((item) => item.title) && (
              <div className="mt-6">
                <h2 className="text-lg font-bold uppercase border-b border-gray-400 pb-1">
                  Projects
                </h2>

                {resume.projects
                  .filter((item) => item.title)
                  .map((item, index) => (
                    <div key={index} className="mt-4">
                      <h3 className="font-semibold text-gray-900">
                        {item.title}
                      </h3>

                      {item.technologies?.length > 0 && (
                        <p className="text-sm text-gray-600">
                          Technologies: {item.technologies.join(", ")}
                        </p>
                      )}

                      {item.projectLink && (
                        <a
                          href={previewLink(item.projectLink)}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-blue-700 underline"
                        >
                          View Project
                        </a>
                      )}

                      {item.description && (
                        <p className="text-sm text-gray-700 mt-1 whitespace-pre-line">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            )}

            {/* Certifications */}
            {resume.certifications.some((item) => item.name) && (
              <div className="mt-6">
                <h2 className="text-lg font-bold uppercase border-b border-gray-400 pb-1">
                  Certifications
                </h2>

                {resume.certifications
                  .filter((item) => item.name)
                  .map((item, index) => (
                    <div key={index} className="mt-3">
                      <span className="font-semibold text-gray-900">
                        {item.name}
                      </span>

                      <span className="text-sm text-gray-600">
                        {item.organization ? ` - ${item.organization}` : ""}
                        {item.year ? ` (${item.year})` : ""}
                      </span>
                    </div>
                  ))}
              </div>
            )}

          </section>
        )}

      </div>
    </div>
  );
};

export default ResumeBuilder;
