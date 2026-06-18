import React, { useEffect, useState } from "react";
import axios from "axios";

const ApprovePage = () => {

  const [memories, setMemories] = useState([]);

  useEffect(() => {
    fetchMemories();
  }, []);

  const fetchMemories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/memory");
      setMemories(res.data || []);
    } catch (err) {
      console.log(err);
      setMemories([]);
    }
  };

  const approve = async (id) => {
    await axios.put(`http://localhost:5000/api/memory/approve/${id}`);
    fetchMemories();
  };

  const reject = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/memory/reject/${id}`);
    } catch {
      await axios.delete(`http://localhost:5000/api/memory/delete/${id}`);
    }
    fetchMemories();
  };

  const getStatusColor = (status) => {
    if (status === "Approved") return "#22c55e";
    if (status === "Rejected") return "#ef4444";
    return "#facc15";
  };

  return (
    <div style={styles.page}>

      <h1 style={styles.title}>🛠️ Memory Approval Panel</h1>

      {memories.length === 0 ? (
        <div style={styles.empty}>
          No memory requests available
        </div>
      ) : (

        <div style={styles.grid}>

          {memories.map((m) => (

            <div key={m._id} style={styles.card}>

              {/* HEADER */}
              <div style={styles.header}>
                <div>
                  <h2 style={styles.name}>{m.name}</h2>
                  <p style={styles.email}>{m.email}</p>
                </div>

                <span
                  style={{
                    ...styles.status,
                    background: getStatusColor(m.status)
                  }}
                >
                  {m.status || "Pending"}
                </span>
              </div>

              {/* CONTENT */}
              <h3 style={styles.event}>🎯 {m.eventName}</h3>
              <p style={styles.desc}>{m.desc}</p>

              {/* MEDIA */}
              {m.media && (
                <div style={styles.mediaBox}>

                  {m.mediaType?.includes("image") && (
                    <img
                      src={`http://localhost:5000/uploads/${m.media}`}
                      alt="memory"
                      style={styles.media}
                    />
                  )}

                  {m.mediaType?.includes("video") && (
                    <video controls style={styles.media}>
                      <source
                        src={`http://localhost:5000/uploads/${m.media}`}
                        type={m.mediaType}
                      />
                    </video>
                  )}

                </div>
              )}

              {/* ACTIONS */}
              <div style={styles.actions}>

                <button
                  onClick={() => approve(m._id)}
                  style={styles.approveBtn}
                >
                  ✅ Approve
                </button>

                <button
                  onClick={() => reject(m._id)}
                  style={styles.rejectBtn}
                >
                  ❌ Reject
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default ApprovePage;

/* ================= UI STYLES ONLY ================= */

const styles = {

  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0f172a,#1e293b)",
    padding: "30px",
    color: "white"
  },

  title: {
    textAlign: "center",
    fontSize: "34px",
    marginBottom: "25px",
    fontWeight: "bold",
    color: "#fff"
  },

  empty: {
    textAlign: "center",
    padding: "30px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "12px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "18px",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.1)",
    transition: "0.3s"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px"
  },

  name: {
    margin: 0,
    fontSize: "18px"
  },

  email: {
    fontSize: "12px",
    color: "#cbd5e1"
  },

  status: {
    padding: "5px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
    color: "#000"
  },

  event: {
    margin: "10px 0 5px",
    color: "#fff"
  },

  desc: {
    fontSize: "13px",
    color: "#cbd5e1"
  },

  mediaBox: {
    marginTop: "12px"
  },

  media: {
    width: "100%",
    maxHeight: "220px",
    borderRadius: "12px",
    objectFit: "cover"
  },

  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px"
  },

  approveBtn: {
    flex: 1,
    marginRight: "8px",
    padding: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#22c55e",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },

  rejectBtn: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#ef4444",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  }
};