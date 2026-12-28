
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import MyApplications from "./pages/MyApplications";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import NotFound from "./pages/NotFound";
import PostJob from "./pages/PostJob";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";

import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminJobs from "./pages/AdminJobs";
import AdminApplications from "./pages/AdminApplications";

import ResumeBuilder from "./pages/ResumeBuilder";

// Password Reset Pages
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

function App() {
  return (
    <>
      <Navbar />

      <main className="min-h-[60vh]">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />

          {/* Password Reset Routes */}
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password/:token"
            element={<ResetPassword />}
          />

          {/* Protected Routes - Both Roles */}
          <Route
            element={
              <ProtectedRoute
                allowedRoles={["jobseeker", "recruiter"]}
              />
            }
          >
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />
          </Route>

          {/* Job Seeker Routes */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["jobseeker"]} />
            }
          >
            <Route
              path="/my-applications"
              element={<MyApplications />}
            />

            {/* Resume Builder */}
            <Route
              path="/resume-builder"
              element={<ResumeBuilder />}
            />
          </Route>

          {/* Recruiter Routes */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["recruiter"]} />
            }
          >
            <Route
              path="/recruiter-dashboard"
              element={<RecruiterDashboard />}
            />

            <Route path="/post-job" element={<PostJob />} />
            <Route path="/edit-job/:id" element={<PostJob />} />
          </Route>

          {/* Admin Routes */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["admin"]} />
            }
          >
            <Route
              path="/admin-dashboard"
              element={<AdminDashboard />}
            />

            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/jobs" element={<AdminJobs />} />

            <Route
              path="/admin/applications"
              element={<AdminApplications />}
            />
          </Route>

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
