
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Mail,
  ArrowLeft,
  Send,
  CheckCircle2,
} from "lucide-react";
import api from "../services/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/forgot-password", {
        email: email.trim(),
      });

      setSuccess(
        response.data.message ||
          "If an account exists with this email, a password reset link will be sent."
      );

      setEmail("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center justify-center gap-2 mb-8"
        >
          <div className="bg-blue-600 text-white p-2.5 rounded-xl">
            <BriefcaseBusiness size={25} />
          </div>

          <span className="text-2xl font-bold text-slate-900">
            Job<span className="text-blue-600">City</span>
          </span>
        </Link>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-7 sm:p-9">

          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
            <Mail size={27} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Forgot Password?
          </h1>

          <p className="text-slate-500 text-sm leading-6 mb-7">
            Don't worry! Enter your registered email address and
            we'll send you a link to reset your password.
          </p>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm mb-5">
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-4 mb-5">
              <div className="flex items-start gap-2">
                <CheckCircle2 size={20} className="shrink-0 mt-0.5" />
                <p className="text-sm leading-6">{success}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                    setSuccess("");
                  }}
                  placeholder="Enter your registered email"
                  className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              {loading ? (
                "Sending..."
              ) : (
                <>
                  <Send size={18} />
                  Send Reset Link
                </>
              )}
            </button>

          </form>

          <div className="mt-7 pt-6 border-t border-slate-100">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition"
            >
              <ArrowLeft size={17} />
              Back to Login
            </Link>
          </div>

        </div>

        <p className="text-center text-xs text-slate-400 mt-7">
          © {new Date().getFullYear()} JobCity. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default ForgotPassword;
