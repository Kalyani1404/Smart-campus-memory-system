// src/pages/StudentDashboard.js

import React from "react";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {

  const navigate = useNavigate();

  // ✅ USER DATA
  const userName =
    localStorage.getItem("userName") ||
    "Student";

  const userEmail =
    localStorage.getItem("userEmail") ||
    "student@gmail.com";

  // ✅ DASHBOARD CARDS
  const cards = [

    {
      title: "Upload Memories",
      subtitle: "Share campus moments",
      icon: "📸",
      path: "/upload"
    },

    {
      title: "Notes",
      subtitle: "View study materials",
      icon: "📚",
      path: "/notes"
    },

    {
      title: "Result",
      subtitle: "Check performance",
      icon: "📄",
      path: "/result"
    }

  ];

  return (

    <div style={styles.container}>

      {/* =======================================================
         🔥 HERO SECTION
      ======================================================= */}

      <motion.div

        initial={{
          opacity: 0,
          y: -40
        }}

        animate={{
          opacity: 1,
          y: 0
        }}

        style={styles.heroSection}
      >

        {/* LEFT */}
        <div style={styles.heroLeft}>

          <div style={styles.heroBadge}>

            ✨ Smart Campus Portal

          </div>

          <h1 style={styles.heroTitle}>

            Welcome Back,
            <br />

            <span style={styles.heroName}>
              {userName}
            </span>

          </h1>

          <p style={styles.heroText}>

            Access your academic memories,
            notes, results,
            and campus resources from one
            modern professional dashboard.

          </p>

          <div style={styles.heroButtons}>

            <button
              style={styles.primaryBtn}
              onClick={() =>
                navigate("/notes")
              }
            >

              📚 Explore Notes

            </button>

            <button
              style={styles.secondaryBtn}
              onClick={() =>
                navigate("/upload")
              }
            >

              📸 Upload Memory

            </button>

          </div>

        </div>

        {/* RIGHT PROFILE */}
        <div style={styles.heroProfileCard}>

          <div style={styles.profileTop}>

            <div style={styles.heroCircle}>

              {userName.charAt(0)}

            </div>

            <div>

              <h2 style={styles.heroProfileName}>

                {userName}

              </h2>

              <p style={styles.heroProfileEmail}>

                {userEmail}

              </p>

            </div>

          </div>

          {/* DETAILS */}
          <div style={styles.profileDetails}>

            <div style={styles.detailBox}>

              <h3>12</h3>

              <p>Subjects</p>

            </div>

            <div style={styles.detailBox}>

              <h3>89%</h3>

              <p>Attendance</p>

            </div>

            <div style={styles.detailBox}>

              <h3>24</h3>

              <p>Notes</p>

            </div>

          </div>

        </div>

      </motion.div>

      {/* =======================================================
         🔥 PROFESSIONAL QUICK ACCESS
      ======================================================= */}

      <div style={styles.sectionTop}>

        <div>

          <h2 style={styles.sectionTitle}>
            Quick Access
          </h2>

          <p style={styles.sectionSub}>
            Your most used academic tools
          </p>

        </div>

      </div>

      <div style={styles.cardContainer}>

        {cards.map((card, index) => (

          <motion.div

            key={index}

            whileHover={{
              y: -8,
              scale: 1.03
            }}

            whileTap={{
              scale: 0.97
            }}

            style={styles.card}

            onClick={() =>
              navigate(card.path)
            }
          >

            <div style={styles.cardGlow}></div>

            <div style={styles.cardIcon}>

              {card.icon}

            </div>

            <h3 style={styles.cardTitle}>

              {card.title}

            </h3>

            <p style={styles.cardSubtitle}>

              {card.subtitle}

            </p>

          </motion.div>

        ))}

      </div>

    </div>

  );

};

export default StudentDashboard;

/* =======================================================
   🎨 PROFESSIONAL INLINE CSS
======================================================= */

const styles = {

  container: {

    minHeight: "100vh",

    padding: "40px",

    background:
      "linear-gradient(135deg,#050816,#071120,#111827)",

    color: "white",

    fontFamily:
      "Poppins, sans-serif"

  },

  /* HERO */

  heroSection: {

    display: "flex",

    justifyContent:
      "space-between",

    alignItems: "center",

    gap: "40px",

    marginBottom: "45px",

    flexWrap: "wrap"

  },

  heroLeft: {

    flex: 1,

    minWidth: "320px"

  },

  heroBadge: {

    display: "inline-block",

    padding: "10px 18px",

    borderRadius: "40px",

    marginBottom: "22px",

    background:
      "rgba(139,92,246,0.15)",

    color: "#a78bfa",

    border:
      "1px solid rgba(139,92,246,0.25)",

    fontSize: "14px",

    fontWeight: "600"

  },

  heroTitle: {

    fontSize: "58px",

    lineHeight: "1.1",

    fontWeight: "800",

    marginBottom: "20px"

  },

  heroName: {

    background:
      "linear-gradient(135deg,#3b82f6,#8b5cf6)",

    WebkitBackgroundClip: "text",

    WebkitTextFillColor: "transparent"

  },

  heroText: {

    color: "#cbd5e1",

    fontSize: "17px",

    lineHeight: "1.8",

    maxWidth: "650px",

    marginBottom: "30px"

  },

  heroButtons: {

    display: "flex",

    gap: "18px",

    flexWrap: "wrap"

  },

  primaryBtn: {

    border: "none",

    padding: "14px 24px",

    borderRadius: "14px",

    background:
      "linear-gradient(135deg,#3b82f6,#8b5cf6)",

    color: "white",

    fontWeight: "600",

    cursor: "pointer",

    fontSize: "15px"

  },

  secondaryBtn: {

    border:
      "1px solid rgba(255,255,255,0.12)",

    padding: "14px 24px",

    borderRadius: "14px",

    background:
      "rgba(255,255,255,0.05)",

    color: "white",

    fontWeight: "600",

    cursor: "pointer",

    fontSize: "15px"

  },

  /* PROFILE */

  heroProfileCard: {

    width: "340px",

    background:
      "rgba(255,255,255,0.06)",

    border:
      "1px solid rgba(255,255,255,0.08)",

    borderRadius: "28px",

    padding: "26px",

    backdropFilter: "blur(16px)",

    boxShadow:
      "0 14px 35px rgba(0,0,0,0.3)"

  },

  profileTop: {

    display: "flex",

    alignItems: "center",

    gap: "18px",

    marginBottom: "24px"

  },

  heroCircle: {

    width: "75px",

    height: "75px",

    borderRadius: "50%",

    background:
      "linear-gradient(135deg,#3b82f6,#8b5cf6)",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    fontSize: "30px",

    fontWeight: "700"

  },

  heroProfileName: {

    margin: 0,

    fontSize: "21px",

    fontWeight: "700"

  },

  heroProfileEmail: {

    marginTop: "6px",

    color: "#cbd5e1",

    fontSize: "14px"

  },

  profileDetails: {

    display: "grid",

    gridTemplateColumns:
      "repeat(3,1fr)",

    gap: "12px"

  },

  detailBox: {

    textAlign: "center",

    padding: "16px 8px",

    borderRadius: "16px",

    background:
      "rgba(255,255,255,0.04)",

    border:
      "1px solid rgba(255,255,255,0.06)"

  },

  /* SECTION */

  sectionTop: {

    marginBottom: "22px"

  },

  sectionTitle: {

    fontSize: "28px",

    marginBottom: "6px"

  },

  sectionSub: {

    color: "#94a3b8",

    fontSize: "14px"

  },

  /* CARDS */

  cardContainer: {

    display: "grid",

    gridTemplateColumns:
      "repeat(auto-fit,minmax(180px,1fr))",

    gap: "18px",

    marginBottom: "35px"

  },

  card: {

    position: "relative",

    overflow: "hidden",

    background:
      "rgba(255,255,255,0.05)",

    border:
      "1px solid rgba(255,255,255,0.08)",

    borderRadius: "22px",

    padding: "28px 18px",

    cursor: "pointer",

    backdropFilter: "blur(10px)",

    boxShadow:
      "0 10px 24px rgba(0,0,0,0.18)"

  },

  cardGlow: {

    position: "absolute",

    top: "-40px",

    right: "-30px",

    width: "120px",

    height: "120px",

    borderRadius: "50%",

    background:
      "rgba(139,92,246,0.15)"

  },

  cardIcon: {

    fontSize: "34px",

    marginBottom: "14px",

    position: "relative",

    zIndex: 2

  },

  cardTitle: {

    fontSize: "18px",

    fontWeight: "600",

    marginBottom: "8px",

    position: "relative",

    zIndex: 2

  },

  cardSubtitle: {

    fontSize: "13px",

    color: "#cbd5e1",

    lineHeight: "1.5",

    position: "relative",

    zIndex: 2

  }

};