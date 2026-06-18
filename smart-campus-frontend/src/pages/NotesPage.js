import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

const NotesPage = () => {

  const [notes, setNotes] =
    useState([]);

  useEffect(() => {

    axios

      .get(
        "http://localhost:5000/api/notes"
      )

      .then((res) => {

        setNotes(res.data);

      })

      .catch((err) => {

        console.log(err);

      });

  }, []);

  return (

    <div style={styles.container}>

      <h1 style={styles.title}>
        📚 Subject Notes
      </h1>

      <div style={styles.grid}>

        {notes.map((note) => (

          <div
            key={note._id}
            style={styles.card}
          >

            <h2 style={styles.subject}>

              {note.subject}

            </h2>

            <p style={styles.admin}>

              Uploaded By:
              {" "}
              {note.adminName}

            </p>

            {/* PDF */}

            {
              note.fileType.includes(
                "pdf"
              ) && (

                <a
                  href={note.file}
                  target="_blank"
                  rel="noreferrer"
                  style={styles.button}
                >

                  View PDF

                </a>

              )
            }

            {/* IMAGE */}

            {
              note.fileType.includes(
                "image"
              ) && (

                <img
                  src={note.file}
                  alt=""
                  style={{
                    width: "100%",
                    borderRadius: "12px",
                    marginTop: "15px"
                  }}
                />

              )
            }

            {/* VIDEO */}

            {
              note.fileType.includes(
                "video"
              ) && (

                <video
                  controls
                  style={{
                    width: "100%",
                    marginTop: "15px",
                    borderRadius: "12px"
                  }}
                >

                  <source
                    src={note.file}
                    type={note.fileType}
                  />

                </video>

              )
            }

          </div>

        ))}

      </div>

    </div>

  );

};

export default NotesPage;

const styles = {

  container: {

    minHeight: "100vh",

    padding: "40px",

    background:
      "linear-gradient(135deg,#071120,#111827)",

    color: "white"

  },

  title: {

    textAlign: "center",

    marginBottom: "40px",

    fontSize: "42px"

  },

  grid: {

    display: "grid",

    gridTemplateColumns:
      "repeat(auto-fit,minmax(320px,1fr))",

    gap: "25px"

  },

  card: {

    background:
      "rgba(255,255,255,0.06)",

    padding: "24px",

    borderRadius: "22px"

  },

  subject: {

    marginBottom: "10px"

  },

  admin: {

    color: "#cbd5e1",

    marginBottom: "20px"

  },

  button: {

    padding: "12px 20px",

    borderRadius: "12px",

    background:
      "#8b5cf6",

    color: "white",

    textDecoration: "none",

    display: "inline-block"

  }

};