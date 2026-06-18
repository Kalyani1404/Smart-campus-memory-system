// src/pages/AdminDashboard.js

import React, {
  useState
} from "react";

import { motion } from "framer-motion";

import axios from "axios";

import {
  useNavigate
} from "react-router-dom";

import "../styles/dashboard.css";

const AdminDashboard = () => {

  const navigate =
    useNavigate();

  // ✅ ADMIN INFO

  const adminName =
    localStorage.getItem("userName") ||
    "Admin";

  const adminEmail =
    localStorage.getItem("userEmail") ||
    "admin@gmail.com";

  // 🔥 DASHBOARD CARDS

  const cards = [

    {
      title: "Approve Memories 📸",
      desc: "Verify uploads"
    },

    {
      title: "Manage Students 👨‍🎓",
      desc: "Student records & results"
    },

    {
      title: "Reports 📊",
      desc: "Generate reports"
    },

    {
      title: "Events 🎉",
      desc: "Manage events"
    }

  ];

  // ==========================================
  // ✅ NOTES STATES
  // ==========================================

  const [subject, setSubject] =
    useState("");

  const [pdf, setPdf] =
    useState("");

  const [fileType, setFileType] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // ==========================================
  // ✅ FILE UPLOAD
  // ==========================================

  const handleFileUpload = (e) => {

    const file =
      e.target.files[0];

    if (!file) return;

    // FILE SIZE VALIDATION

    if (
      file.size >
      20 * 1024 * 1024
    ) {

      alert(
        "File size should be below 20MB"
      );

      return;

    }

    setFileType(file.type);

    const reader =
      new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend = () => {

      setPdf(reader.result);

    };

  };

  // ==========================================
  // ✅ ADD NOTE
  // ==========================================

  const handleAddNote =
    async () => {

      if (
        !subject ||
        !pdf
      ) {

        alert(
          "Fill All Fields"
        );

        return;

      }

      try {

        setLoading(true);

        const res =
          await axios.post(

            "http://localhost:5000/api/notes/add",

            {

              subject,

              adminName,

              file: pdf,

              fileType

            }

          );

        console.log(
          "UPLOAD SUCCESS:",
          res.data
        );

        alert(
          "✅ Uploaded Successfully"
        );

        setSubject("");

        setPdf("");

        setFileType("");

      }

      catch (err) {

        console.log(
          "UPLOAD ERROR:",
          err.response?.data ||
          err.message
        );

        alert(

          err.response?.data?.message ||

          "❌ Upload Failed"

        );

      }

      finally {

        setLoading(false);

      }

    };

  return (

    <div className="dashboard-container">

      {/* ================================= */}
      {/* ✅ HEADER */}
      {/* ================================= */}

      <div style={styles.topSection}>

        {/* LEFT */}

        <div>

          <h1 style={styles.title}>
            🛠️ Admin Dashboard
          </h1>

          <p style={styles.sub}>
            Manage campus activities
          </p>

        </div>

        {/* RIGHT PROFILE */}

        <div style={styles.profileCard}>

          <div style={styles.circle}>

            {
              adminName.charAt(0)
            }

          </div>

          <div>

            <h3 style={styles.pName}>

              {adminName}

            </h3>

            <p style={styles.pEmail}>

              {adminEmail}

            </p>

          </div>

        </div>

      </div>

      {/* ================================= */}
      {/* ✅ CARDS */}
      {/* ================================= */}

      <div className="dashboard-grid">

        {cards.map((card, i) => (

          <motion.div

            key={i}

            className="dashboard-card"

            whileHover={{
              scale: 1.05,
              rotate: 1
            }}

            whileTap={{
              scale: 0.96
            }}

            transition={{
              duration: 0.3
            }}

            style={{
              cursor: "pointer"
            }}

            onClick={() => {

              // APPROVE MEMORIES

              if (i === 0) {

                navigate(
                  "/admin/approve"
                );

              }

              // MANAGE STUDENTS
              // 🔥 NEW MANAGE STUDENT SECTION

              if (i === 1) {

                navigate(
                  "/admin/manage-students"
                );

              }

              // REPORTS

              if (i === 2) {

                navigate(
                  "/admin/reports"
                );

              }

              // EVENTS

              if (i === 3) {

                navigate(
                  "/admin/events"
                );

              }

            }}
          >

            <motion.h2

              whileHover={{
                scale: 1.05
              }}
            >

              {card.title}

            </motion.h2>

            <p>
              {card.desc}
            </p>

          </motion.div>

        ))}

      </div>

      {/* ================================= */}
      {/* ✅ NOTES SECTION */}
      {/* ================================= */}

      <motion.div

        initial={{
          opacity: 0,
          y: 40
        }}

        animate={{
          opacity: 1,
          y: 0
        }}

        transition={{
          duration: 0.5
        }}

        style={styles.notesBox}
      >

        {/* LEFT */}

        <div style={styles.left}>

          <h2 style={styles.notesTitle}>
            📚 Upload Study Material
          </h2>

          <p style={styles.notesDesc}>
            Upload PDFs, Images,
            Videos for Students
          </p>

        </div>

        {/* RIGHT */}

        <div style={styles.right}>

          {/* SUBJECT */}

          <input

            type="text"

            placeholder="Subject Name"

            value={subject}

            onChange={(e) =>
              setSubject(
                e.target.value
              )
            }

            style={styles.input}
          />

          {/* FILE */}

          <input

            type="file"

            accept=".pdf,image/*,video/*"

            onChange={
              handleFileUpload
            }

            style={styles.file}
          />

          {/* BUTTON */}

          <motion.button

            whileHover={{
              scale: 1.03
            }}

            whileTap={{
              scale: 0.95
            }}

            onClick={handleAddNote}

            style={styles.btn}

            disabled={loading}
          >

            {

              loading

                ? "Uploading..."

                : "Upload File"

            }

          </motion.button>

        </div>

      </motion.div>

    </div>

  );

};

export default AdminDashboard;

// ==========================================
// 🎨 INLINE CSS
// ==========================================

const styles = {

  topSection: {

    display: "flex",

    justifyContent:
      "space-between",

    alignItems: "center",

    marginBottom: "35px",

    flexWrap: "wrap",

    gap: "20px"
  },

  title: {

    fontSize: "40px",

    color: "white",

    fontWeight: "700"
  },

  sub: {

    color: "#cbd5e1",

    marginTop: "5px"
  },

  profileCard: {

    display: "flex",

    alignItems: "center",

    gap: "15px",

    padding: "16px 20px",

    borderRadius: "20px",

    background:
      "rgba(255,255,255,0.06)",

    border:
      "1px solid rgba(255,255,255,0.08)",

    backdropFilter: "blur(10px)",

    transition: "0.3s"
  },

  circle: {

    width: "60px",

    height: "60px",

    borderRadius: "50%",

    background:
      "linear-gradient(135deg,#06b6d4,#8b5cf6)",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    fontSize: "25px",

    fontWeight: "700",

    color: "white"
  },

  pName: {

    color: "white",

    margin: 0,

    fontSize: "18px"
  },

  pEmail: {

    color: "#cbd5e1",

    marginTop: "5px",

    fontSize: "14px"
  },

  notesBox: {

    marginTop: "35px",

    padding: "30px",

    borderRadius: "24px",

    background:
      "rgba(255,255,255,0.05)",

    display: "flex",

    justifyContent:
      "space-between",

    flexWrap: "wrap",

    gap: "25px",

    border:
      "1px solid rgba(255,255,255,0.08)",

    backdropFilter: "blur(12px)"
  },

  left: {

    flex: 1,

    minWidth: "250px"
  },

  notesTitle: {

    color: "white",

    fontSize: "30px",

    marginBottom: "10px"
  },

  notesDesc: {

    color: "#cbd5e1",

    lineHeight: "1.6"
  },

  right: {

    flex: 1,

    display: "flex",

    flexDirection: "column",

    gap: "15px",

    minWidth: "300px"
  },

  input: {

    padding: "14px",

    borderRadius: "12px",

    border: "none",

    outline: "none",

    background:
      "rgba(255,255,255,0.08)",

    color: "white",

    fontSize: "14px"
  },

  file: {

    padding: "12px",

    borderRadius: "12px",

    color: "white",

    background:
      "rgba(255,255,255,0.08)"
  },

  btn: {

    padding: "14px",

    border: "none",

    borderRadius: "12px",

    background:
      "linear-gradient(135deg,#06b6d4,#8b5cf6)",

    color: "white",

    fontWeight: "600",

    cursor: "pointer",

    fontSize: "15px",

    transition: "0.3s"
  }

};