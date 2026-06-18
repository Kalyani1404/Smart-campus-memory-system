// src/pages/AdminDashboard.js

import React, {
  useState,
  useEffect
} from "react";

import axios from "axios";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import "../styles/dashboard.css";

const AdminDashboard = () => {

  const navigate = useNavigate();

  const adminName =
    localStorage.getItem("userName") || "Admin";

  const adminEmail =
    localStorage.getItem("userEmail") ||
    "admin@gmail.com";

  const [results, setResults] =
    useState([]);

  const [view, setView] =
    useState("home");

  const [subject, setSubject] =
    useState("");

  const [file, setFile] =
    useState(null);

  // =====================================
  // ✅ REPORT STATES
  // =====================================

  const [year, setYear] =
    useState("");

  const [funds, setFunds] =
    useState("");

  const [attendance, setAttendance] =
    useState("");

  const [reportList, setReportList] =
    useState([]);

  useEffect(() => {

    fetchResults();

  }, []);

  // =====================================
  // ✅ FETCH RESULTS
  // =====================================

  const fetchResults = async () => {

    try {

      const res =
        await axios.get(
          "http://localhost:5000/api/results"
        );

      setResults(res.data || []);

    }

    catch (err) {

      console.log(err.message);

    }

  };

  // =====================================
  // ✅ HANDLE FILE
  // =====================================

  const handleFile = (e) => {

    setFile(e.target.files[0]);

  };

  // =====================================
  // ✅ UPLOAD NOTES
  // =====================================

  const uploadNote = async () => {

    if (!subject || !file) {

      alert("Please fill all fields");

      return;

    }

    const reader =
      new FileReader();

    reader.onloadend =
      async () => {

        try {

          await axios.post(

            "http://localhost:5000/api/notes/add",

            {
              subject,
              adminName,
              file: reader.result,
              fileType: file.type
            }

          );

          alert(
            "Note Uploaded Successfully"
          );

          setSubject("");

          setFile(null);

        }

        catch (err) {

          console.log(err);

        }

      };

    reader.readAsDataURL(file);

  };

  // =====================================
  // ✅ SAVE REPORT DATA
  // =====================================

  const saveReport = () => {

    if (
      !year ||
      !funds ||
      !attendance
    ) {

      alert(
        "Please fill all fields"
      );

      return;

    }

    const newData = {
      year,
      funds,
      attendance
    };

    setReportList([
      ...reportList,
      newData
    ]);

    setYear("");
    setFunds("");
    setAttendance("");

    alert(
      "Report Added Successfully"
    );

  };

  // =====================================
  // ⭐ STAR SYSTEM
  // =====================================

  const getStars = (percentage) => {

    const p = Number(percentage);

    if (p >= 85)
      return "⭐⭐⭐⭐⭐";

    if (p >= 70)
      return "⭐⭐⭐⭐";

    if (p >= 60)
      return "⭐⭐⭐";

    if (p >= 50)
      return "⭐⭐";

    return "⭐";

  };

  // =====================================
  // ✅ DASHBOARD CARDS
  // =====================================

  const cards = [

    {
      title: "Approve Memories 📸",
      desc: "Verify student uploads",
      route: "/admin/approve"
    },

    {
      title: "Manage Students 👨‍🎓",
      desc: "View students & results",
      action: () =>
        setView("students")
    },

    {
      title: "Reports 📊",
      desc: "Add yearly reports",
      action: () =>
        setView("reports")
    },

    {
      title: "Events 🎉",
      desc: "Manage events",
      route: "/admin/events"
    }

  ];

  return (

    <div className="dashboard-container">

      {/* ===================================== */}
      {/* HEADER */}
      {/* ===================================== */}

      <div style={styles.header}>

        <div>

          <h1 style={styles.title}>
            🛠️ Admin Dashboard
          </h1>

          <p style={styles.sub}>
            Smart Campus System
          </p>

        </div>

        <div style={styles.profile}>

          <motion.div
            style={styles.avatar}
            whileHover={{
              scale: 1.1,
              rotate: 8
            }}
          >

            {adminName.charAt(0)}

          </motion.div>

          <div>

            <h3 style={{
              color: "white",
              marginBottom: "3px"
            }}>
              {adminName}
            </h3>

            <p style={{
              color: "#cbd5e1",
              fontSize: "14px"
            }}>
              {adminEmail}
            </p>

          </div>

        </div>

      </div>

      {/* ===================================== */}
      {/* HOME */}
      {/* ===================================== */}

      {view === "home" && (

        <>

          <div className="dashboard-grid">

            {cards.map((c, i) => (

              <motion.div

                key={i}

                className="dashboard-card"

                onClick={() =>
                  c.action
                    ? c.action()
                    : navigate(c.route)
                }

                whileHover={{
                  scale: 1.04,
                  y: -6,
                  boxShadow:
                    "0px 0px 25px rgba(139,92,246,0.35)"
                }}

                transition={{
                  type: "spring",
                  stiffness: 180
                }}

                style={styles.card}
              >

                <h2 style={{
                  color: "white",
                  marginBottom: "10px"
                }}>
                  {c.title}
                </h2>

                <p style={{
                  color: "#cbd5e1"
                }}>
                  {c.desc}
                </p>

              </motion.div>

            ))}

          </div>

          {/* ===================================== */}
          {/* UPLOAD NOTES */}
          {/* ===================================== */}

          <div style={styles.uploadCard}>

            <h2 style={{
              color: "white",
              marginBottom: "15px"
            }}>
              📚 Upload Notes
            </h2>

            <input
              placeholder="Subject Name"
              value={subject}
              onChange={(e) =>
                setSubject(
                  e.target.value
                )
              }
              style={styles.input}
            />

            <input
              type="file"
              onChange={handleFile}
              style={{
                color: "white",
                marginTop: "10px"
              }}
            />

            <button
              onClick={uploadNote}
              style={styles.btn}
            >
              Upload Notes
            </button>

          </div>

        </>

      )}

      {/* ===================================== */}
      {/* REPORT SECTION */}
      {/* ===================================== */}

      {view === "reports" && (

        <div style={styles.resultSection}>

          <button
            onClick={() =>
              setView("home")
            }
            style={styles.backBtn}
          >
            ⬅ Back
          </button>

          <h2 style={styles.heading}>
            📊 Year Wise Funds & Attendance
          </h2>

          {/* FORM */}

          <div style={styles.uploadCard}>

            <input
              placeholder="Enter Year"
              value={year}
              onChange={(e) =>
                setYear(
                  e.target.value
                )
              }
              style={styles.input}
            />

            <input
              placeholder="Enter Funds"
              value={funds}
              onChange={(e) =>
                setFunds(
                  e.target.value
                )
              }
              style={styles.input}
            />

            <input
              placeholder="Enter Attendance"
              value={attendance}
              onChange={(e) =>
                setAttendance(
                  e.target.value
                )
              }
              style={styles.input}
            />

            <button
              onClick={saveReport}
              style={styles.btn}
            >
              Save Report
            </button>

          </div>

          {/* GRAPH */}

          <div style={styles.graphBox}>

            <div style={styles.graphArea}>

              {/* Y AXIS */}

              <div style={styles.yAxis}>

                <span>1L</span>

                <span>75K</span>

                <span>50K</span>

                <span>25K</span>

                <span>0</span>

              </div>

              {/* BARS */}

              <div style={styles.barWrapper}>

                {reportList.map(
                  (item, index) => (

                    <div
                      key={index}
                      style={styles.singleYear}
                    >

                      <div style={styles.barGroup}>

                        {/* FUNDS BAR */}

                        <motion.div
                          whileHover={{
                            scale: 1.05
                          }}
                          style={{
                            ...styles.bar,
                            height:
                              `${item.funds / 300}px`,
                            background:
                              "linear-gradient(180deg,#8b5cf6,#7c3aed)"
                          }}
                        />

                        {/* ATTENDANCE BAR */}

                        <motion.div
                          whileHover={{
                            scale: 1.05
                          }}
                          style={{
                            ...styles.bar,
                            height:
                              `${item.attendance / 1.5}px`,
                            background:
                              "linear-gradient(180deg,#06b6d4,#0891b2)"
                          }}
                        />

                      </div>

                      <h4 style={{
                        color: "white",
                        marginTop: "10px",
                        fontSize: "15px"
                      }}>
                        {item.year}
                      </h4>

                    </div>

                  )
                )}

              </div>

            </div>

            {/* LEGEND */}

            <div style={styles.legend}>

              <div style={styles.legendItem}>

                <div
                  style={{
                    ...styles.legendColor,
                    background:
                      "#8b5cf6"
                  }}
                />

                <span>
                  Funds
                </span>

              </div>

              <div style={styles.legendItem}>

                <div
                  style={{
                    ...styles.legendColor,
                    background:
                      "#06b6d4"
                  }}
                />

                <span>
                  Attendance
                </span>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ===================================== */}
      {/* STUDENTS */}
      {/* ===================================== */}

      {view === "students" && (

        <div style={styles.resultSection}>

          <button
            onClick={() =>
              setView("home")
            }
            style={styles.backBtn}
          >
            ⬅ Back
          </button>

          <motion.h2
            style={styles.heading}
            initial={{
              opacity: 0,
              y: -20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
          >
            ✨ Student Result Analytics
          </motion.h2>

          <div style={styles.gridWrap}>

            {results.map((r, i) => {

              const percent =
                Number(
                  r.percentage || 0
                );

              const passFail =
                percent >= 35
                  ? "PASS"
                  : "FAIL";

              return (

                <motion.div
                  key={i}
                  whileHover={{
                    y: -8,
                    scale: 1.02
                  }}
                  style={styles.resultCard}
                >

                  <div
                    style={
                      styles.studentTop
                    }
                  >

                    <motion.div
                      style={
                        styles.studentAvatar
                      }
                    >

                      {r.studentName?.charAt(0)}

                    </motion.div>

                    <div>

                      <h3
                        style={
                          styles.studentName
                        }
                      >
                        {r.studentName}
                      </h3>

                      <p style={styles.email}>
                        {r.studentEmail}
                      </p>

                    </div>

                  </div>

                  <div style={styles.smallGrid}>

                    <motion.div
                      style={
                        styles.smallBox
                      }
                    >

                      <p style={styles.boxLabel}>
                        📊 Percentage
                      </p>

                      <h2
                        style={
                          styles.boxValue
                        }
                      >
                        {percent}%
                      </h2>

                    </motion.div>

                    <motion.div
                      style={{
                        ...styles.smallBox,
                        background:
                          passFail ===
                          "PASS"
                            ? "rgba(34,197,94,0.15)"
                            : "rgba(239,68,68,0.15)"
                      }}
                    >

                      <p style={styles.boxLabel}>
                        🎯 Status
                      </p>

                      <h2
                        style={{
                          color:
                            passFail ===
                            "PASS"
                              ? "#22c55e"
                              : "#ef4444"
                        }}
                      >
                        {passFail}
                      </h2>

                    </motion.div>

                  </div>

                  <motion.div
                    style={styles.starBox}
                  >

                    <p style={styles.boxLabel}>
                      ⭐ Performance Stars
                    </p>

                    <h1
                      style={
                        styles.starText
                      }
                    >
                      {getStars(percent)}
                    </h1>

                  </motion.div>

                  <motion.a
                    href={r.pdf}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{
                      scale: 1.03
                    }}
                    style={styles.link}
                  >
                    🔗 View Result PDF
                  </motion.a>

                </motion.div>

              );

            })}

          </div>

        </div>

      )}

    </div>

  );

};

export default AdminDashboard;

// =====================================
// ✅ STYLES
// =====================================

const styles = {

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
    flexWrap: "wrap",
    gap: "15px"
  },

  title: {
    color: "white",
    fontSize: "38px",
    marginBottom: "5px",
    fontWeight: "700"
  },

  sub: {
    color: "#94a3b8",
    fontSize: "15px"
  },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background:
      "rgba(255,255,255,0.06)",
    padding: "10px 18px",
    borderRadius: "16px",
    backdropFilter: "blur(10px)"
  },

  avatar: {
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    background:
      "linear-gradient(135deg,#7c3aed,#06b6d4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontWeight: "bold",
    fontSize: "22px",
    boxShadow:
      "0 0 20px rgba(124,58,237,0.5)"
  },

  card: {
    background:
      "rgba(255,255,255,0.06)",
    padding: "24px",
    borderRadius: "22px",
    cursor: "pointer",
    backdropFilter: "blur(12px)",
    border:
      "1px solid rgba(255,255,255,0.08)"
  },

  uploadCard: {
    marginTop: "25px",
    padding: "24px",
    background:
      "rgba(255,255,255,0.06)",
    borderRadius: "22px",
    backdropFilter: "blur(10px)",
    border:
      "1px solid rgba(255,255,255,0.08)"
  },

  input: {
    width: "100%",
    padding: "14px",
    marginTop: "15px",
    marginBottom: "15px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.08)",
    outline: "none",
    background:
      "rgba(255,255,255,0.08)",
    color: "white",
    fontSize: "15px"
  },

  btn: {
    width: "100%",
    padding: "14px",
    marginTop: "15px",
    border: "none",
    borderRadius: "12px",
    background:
      "linear-gradient(135deg,#7c3aed,#06b6d4)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "15px"
  },

  resultSection: {
    marginTop: "20px"
  },

  backBtn: {
    marginBottom: "20px",
    padding: "12px 18px",
    borderRadius: "12px",
    border: "none",
    background:
      "linear-gradient(135deg,#334155,#1e293b)",
    color: "white",
    cursor: "pointer",
    fontWeight: "600"
  },

  heading: {
    color: "white",
    marginBottom: "24px",
    fontSize: "30px",
    fontWeight: "700"
  },

  graphBox: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "30px",
    background:
      "rgba(255,255,255,0.05)",
    padding: "35px",
    borderRadius: "24px",
    backdropFilter: "blur(10px)"
  },

  graphArea: {
    display: "flex",
    alignItems: "flex-end",
    gap: "20px"
  },

  yAxis: {
    display: "flex",
    flexDirection: "column",
    justifyContent:
      "space-between",
    height: "320px",
    color: "#cbd5e1",
    fontWeight: "bold"
  },

  barWrapper: {
    display: "flex",
    alignItems: "flex-end",
    gap: "35px",
    height: "320px",
    borderLeft:
      "4px solid rgba(255,255,255,0.4)",
    borderBottom:
      "4px solid rgba(255,255,255,0.4)",
    padding:
      "0 20px 10px 20px"
  },

  singleYear: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },

  barGroup: {
    display: "flex",
    alignItems: "flex-end",
    gap: "12px"
  },

  bar: {
    width: "38px",
    borderRadius:
      "12px 12px 0 0",
    boxShadow:
      "0 0 15px rgba(255,255,255,0.15)"
  },

  legend: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    color: "white",
    justifyContent: "center"
  },

  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "16px",
    fontWeight: "600"
  },

  legendColor: {
    width: "22px",
    height: "22px",
    borderRadius: "6px"
  },

  gridWrap: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(320px,1fr))",
    gap: "25px"
  },

  resultCard: {
    background:
      "rgba(255,255,255,0.06)",
    padding: "24px",
    borderRadius: "24px",
    backdropFilter: "blur(12px)",
    border:
      "1px solid rgba(255,255,255,0.08)",
    boxShadow:
      "0 0 20px rgba(0,0,0,0.2)"
  },

  studentTop: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px"
  },

  studentAvatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background:
      "linear-gradient(135deg,#8b5cf6,#06b6d4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontWeight: "bold",
    fontSize: "24px"
  },

  studentName: {
    color: "white",
    fontSize: "18px",
    marginBottom: "5px"
  },

  email: {
    color: "#cbd5e1",
    fontSize: "14px"
  },

  smallGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
    marginBottom: "18px"
  },

  smallBox: {
    background:
      "rgba(255,255,255,0.06)",
    padding: "18px",
    borderRadius: "18px",
    textAlign: "center"
  },

  boxLabel: {
    color: "#cbd5e1",
    marginBottom: "10px",
    fontSize: "14px"
  },

  boxValue: {
    color: "white",
    fontSize: "28px",
    fontWeight: "700"
  },

  starBox: {
    background:
      "rgba(255,255,255,0.06)",
    padding: "18px",
    borderRadius: "18px",
    textAlign: "center",
    marginBottom: "20px"
  },

  starText: {
    fontSize: "34px"
  },

  link: {
    display: "block",
    textAlign: "center",
    padding: "14px",
    borderRadius: "14px",
    background:
      "linear-gradient(135deg,#7c3aed,#06b6d4)",
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  }

};