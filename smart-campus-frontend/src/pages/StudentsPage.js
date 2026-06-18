import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

const StudentsPage = () => {

  const [results, setResults] =
    useState([]);

  useEffect(() => {

    axios

      .get(
        "http://localhost:5000/api/results"
      )

      .then((res) => {

        setResults(res.data);

      })

      .catch(() => {

        console.log("Error");

      });

  }, []);


  // ====================================
  // ✅ TOPPER
  // ====================================

  const topper =
    results.length > 0

      ? results.reduce((max, r) =>

          r.marks > max.marks
            ? r
            : max

        )

      : null;

  return (

    <div style={styles.container}>

      <h1 style={styles.title}>
        👨‍🎓 Student Results
      </h1>

      {/* TOPPER */}

      {
        topper && (

          <div style={styles.topperBox}>

            🏆 Topper :
            {" "}
            <b>
              {topper.studentName}
            </b>

            {" "}-
            {" "}
            {topper.marks}%

          </div>

        )
      }

      <div style={styles.grid}>

        {results.map((r, index) => (

          <div
            key={index}
            style={styles.card}
          >

            <h2>
              {r.studentName}
            </h2>

            <p>
              {r.studentEmail}
            </p>

            <p>
              Marks :
              {" "}
              <b>
                {r.marks}%
              </b>
            </p>

            <a
              href={r.pdf}
              target="_blank"
              rel="noreferrer"
              style={styles.btn}
            >

              View Result PDF

            </a>

          </div>

        ))}

      </div>

    </div>

  );

};

export default StudentsPage;

const styles = {

  container: {

    minHeight: "100vh",

    padding: "40px",

    background:
      "linear-gradient(135deg,#050816,#111827)",

    color: "white"

  },

  title: {

    marginBottom: "30px"
  },

  topperBox: {

    padding: "18px",

    borderRadius: "16px",

    marginBottom: "25px",

    background:
      "rgba(255,255,255,0.06)"

  },

  grid: {

    display: "grid",

    gridTemplateColumns:
      "repeat(auto-fit,minmax(300px,1fr))",

    gap: "22px"

  },

  card: {

    padding: "25px",

    borderRadius: "20px",

    background:
      "rgba(255,255,255,0.05)"

  },

  btn: {

    display: "inline-block",

    marginTop: "15px",

    padding: "10px 18px",

    borderRadius: "10px",

    textDecoration: "none",

    background:
      "linear-gradient(135deg,#06b6d4,#8b5cf6)",

    color: "white"

  }

};