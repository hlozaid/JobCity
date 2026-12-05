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

          {/* Profile Protected Route - Both Roles */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["jobseeker", "recruiter"]} />
            }
          >
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Job Seeker Protected Routes */}
          <Route element={<ProtectedRoute allowedRoles={["jobseeker"]} />}>
            <Route path="/my-applications" element={<MyApplications />} />
          </Route>

          {/* Profile Protected Route - Both Roles */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["jobseeker", "recruiter"]} />
            }
          >
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Recruiter Protected Routes */}
          <Route element={<ProtectedRoute allowedRoles={["recruiter"]} />}>
            <Route
              path="/recruiter-dashboard"
              element={<RecruiterDashboard />}
            />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/edit-job/:id" element={<PostJob />} />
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
