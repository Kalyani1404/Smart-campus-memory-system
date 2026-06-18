import React from "react";
import "../styles/dashboard.css"; // ✅ FIXED

const AttendancePage = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">📊 Attendance</h1>

      <div className="dashboard-card">
        <p>Your attendance details will appear here.</p>
      </div>
    </div>
  );
};

export default AttendancePage;