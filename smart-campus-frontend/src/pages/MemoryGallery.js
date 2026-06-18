import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

const MemoryGallery = () => {

  const [memories, setMemories] =
    useState([]);

  // ======================================
  // ✅ FETCH APPROVED MEMORIES
  // ======================================

  useEffect(() => {

    fetchMemories();

  }, []);

  const fetchMemories =
    async () => {

      try {

        const res =
          await axios.get(

            "http://localhost:5000/api/memory/approved"

          );

        setMemories(res.data);

      }

      catch (err) {

        console.log(err);

      }

    };

  return (

    <div style={styles.container}>

      {/* TITLE */}

      <h1 style={styles.title}>

        📸 Memory Gallery

      </h1>

      {/* GRID */}

      <div style={styles.grid}>

        {

          memories.map((m) => (

            <div
              style={styles.card}
              key={m._id}
            >

              {/* IMAGE / VIDEO */}

              {

                m.mediaType &&
                m.mediaType.includes(
                  "image"
                )

                ? (

                  <img

                    src={`http://localhost:5000/uploads/${m.media}`}

                    alt="memory"

                    style={styles.media}

                  />

                )

                : (

                  <video
                    controls
                    style={styles.media}
                  >

                    <source

                      src={`http://localhost:5000/uploads/${m.media}`}

                    />

                  </video>

                )

              }

              {/* STUDENT */}

              <h2 style={styles.name}>

                👤 {m.name}

              </h2>

              {/* CLASS */}

              <p style={styles.classText}>

                🎓 {m.className}

              </p>

              {/* DESCRIPTION */}

              <p style={styles.desc}>

                {m.desc}

              </p>

            </div>

          ))

        }

      </div>

    </div>

  );

};

export default MemoryGallery;

/* ====================================== */
/* ✅ STYLES */
/* ====================================== */

const styles = {

  container: {

    minHeight: "100vh",

    padding: "40px",

    background:
      "linear-gradient(135deg,#071120,#111827)",

    color: "white",

    fontFamily:
      "Poppins, sans-serif"

  },

  title: {

    textAlign: "center",

    marginBottom: "40px",

    fontSize: "42px",

    fontWeight: "700"

  },

  grid: {

    display: "grid",

    gridTemplateColumns:
      "repeat(auto-fit,minmax(320px,1fr))",

    gap: "28px"

  },

  card: {

    background:
      "rgba(255,255,255,0.06)",

    border:
      "1px solid rgba(255,255,255,0.08)",

    borderRadius: "22px",

    overflow: "hidden",

    backdropFilter: "blur(12px)",

    boxShadow:
      "0 10px 25px rgba(0,0,0,0.25)"

  },

  media: {

    width: "100%",

    height: "260px",

    objectFit: "cover"

  },

  name: {

    padding: "18px 20px 5px",

    fontSize: "22px"

  },

  classText: {

    padding: "0 20px",

    color: "#94a3b8",

    fontSize: "14px"

  },

  desc: {

    padding: "15px 20px 25px",

    color: "#e2e8f0",

    lineHeight: "1.6"

  }

};