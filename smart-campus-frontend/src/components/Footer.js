import React from "react";

const Footer = () => {
  return (
    <div style={styles.footer}>
      <p style={styles.text}>
        © Smart Campus Memory System • Built for Students 🎓
      </p>
    </div>
  );
};

export default Footer;

/* ===== THEME MATCHED FOOTER STYLES ===== */
const styles = {

  footer: {
    textAlign: "center",
    padding: "18px 20px",

    /* remove gap issue */
    marginTop: "0px",

    /* same dark theme as Home/Login */
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",

    color: "#e2e8f0",

    /* glass effect */
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",

    borderTop: "1px solid rgba(255,255,255,0.1)",

    boxShadow: "0 -10px 30px rgba(0,0,0,0.35)",

    position: "relative"
  },

  text: {
    margin: 0,
    fontSize: "14px",
    fontWeight: "500",
    letterSpacing: "0.6px",

    /* subtle glow like buttons in your UI */
    textShadow: "0 0 10px rgba(0,242,254,0.25)"
  }

};