// src/App.js

import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// 🔹 COMPONENTS
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// 🔹 MAIN PAGES
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// 🔹 DASHBOARDS
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";

// 🔹 ADMIN PAGES
import ApprovePage from "./pages/ApprovePage"; // ✅ ONLY THIS IS NEEDED
import StudentsPage from "./pages/StudentsPage";
import ReportsPage from "./pages/ReportsPage";
import EventsPage from "./pages/EventsPage";

// 🔹 MEMORY SYSTEM
import MemoryGallery from "./pages/MemoryGallery";
import UploadMemory from "./pages/UploadMemory";
import MemoryDetails from "./pages/MemoryDetails";
import CategoryPage from "./pages/CategoryPage";

// 🔹 STUDENT INNER PAGES
import NotesPage from "./pages/NotesPage";
import AssignmentsPage from "./pages/AssignmentsPage";
import AttendancePage from "./pages/AttendancePage";
import Result from "./pages/Result";

// 🔹 TRIP FEATURES
import TripMapPage from "./pages/TripMapPage";
import TripGalleryPage from "./pages/TripGalleryPage";

function App() {

  const role = localStorage.getItem("role");

  const ProfileRedirect = () => {

    if (role === "admin") {
      return <Navigate to="/admin" />;
    }

    return <Navigate to="/student" />;
  };

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* DASHBOARDS */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

        {/* PROFILE */}
        <Route path="/profile" element={<ProfileRedirect />} />

        {/* ========================= */}
        {/* 🔥 FIXED ROUTE HERE */}
        {/* ========================= */}

        <Route
          path="/admin/approve"
          element={<ApprovePage />}   // ✅ FIXED
        />

        <Route
          path="/admin/students"
          element={<StudentsPage />}
        />

        <Route
          path="/admin/reports"
          element={<ReportsPage />}
        />

        <Route
          path="/admin/events"
          element={<EventsPage />}
        />

        {/* MEMORY SYSTEM */}
        <Route path="/gallery" element={<MemoryGallery />} />
        <Route path="/upload" element={<UploadMemory />} />
        <Route path="/memory/:id" element={<MemoryDetails />} />

        {/* CATEGORY */}
        <Route path="/category/:name" element={<CategoryPage />} />

        {/* STUDENT */}
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/assignments" element={<AssignmentsPage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/result" element={<Result />} />

        {/* TRIP */}
        <Route path="/trip-map" element={<TripMapPage />} />
        <Route path="/trip-gallery/:place" element={<TripGalleryPage />} />

        {/* 404 */}
        <Route
          path="*"
          element={
            <div style={{
              minHeight: "70vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              background: "#0f172a",
              color: "white"
            }}>
              <h1 style={{ fontSize: "70px" }}>404 ❌</h1>
              <p style={{ fontSize: "18px", color: "#cbd5e1" }}>
                Page Not Found
              </p>
            </div>
          }
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;