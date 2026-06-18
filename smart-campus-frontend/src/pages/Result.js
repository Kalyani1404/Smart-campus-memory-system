import React, {
  useState
} from "react";

import axios from "axios";

const Result = () => {

  const [pdf, setPdf] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [selectedFileName, setSelectedFileName] =
    useState("");

  const [percentage, setPercentage] =
    useState("");

  const studentName =
    localStorage.getItem("userName") ||
    "Student";

  const studentEmail =
    localStorage.getItem("userEmail") ||
    "";

  // ====================================
  // FILE
  // ====================================

  const handleFile = (e) => {

    const file =
      e.target.files[0];

    if (!file) return;

    setSelectedFileName(
      file.name
    );

    const reader =
      new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend = () => {

      setPdf(
        reader.result
      );

    };

  };

  // ====================================
  // UPLOAD
  // ====================================

  const uploadResult =
    async () => {

      if (!pdf || !percentage) {

        alert(
          "Enter Percentage & Upload PDF"
        );

        return;

      }

      try {

        setLoading(true);

        await axios.post(

          "http://localhost:5000/api/results/upload",

          {

            studentName,

            studentEmail,

            percentage,

            pdf

          }

        );

        alert(
          "✅ Result Uploaded"
        );

        setPdf("");

        setPercentage("");

        setSelectedFileName("");

      }

      catch (err) {

        alert(
          "❌ Upload Failed"
        );

      }

      finally {

        setLoading(false);

      }

    };

  return (

    <div style={styles.container}>

      <div style={styles.box}>

        <h1 style={styles.title}>
          📄 Smart Result Upload
        </h1>

        <p style={styles.sub}>
          Upload Percentage & Result PDF
        </p>

        <div style={styles.infoBox}>

          <p>
            👤 {studentName}
          </p>

          <p>
            📧 {studentEmail}
          </p>

        </div>

        {/* PERCENTAGE */}

        <input

          type="number"

          placeholder="Enter Percentage"

          value={percentage}

          onChange={(e) =>
            setPercentage(e.target.value)
          }

          style={styles.input}
        />

        {/* PDF */}

        <input

          type="file"

          accept=".pdf"

          onChange={handleFile}

          style={styles.input}
        />

        {

          selectedFileName && (

            <div style={styles.fileBox}>

              📎 {selectedFileName}

            </div>

          )

        }

        <button

          onClick={uploadResult}

          style={styles.btn}
        >

          {

            loading

              ? "Uploading..."

              : "Upload Result"

          }

        </button>

      </div>

    </div>

  );

};

export default Result;

const styles = {

  container: {

    minHeight: "100vh",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    background:
      "linear-gradient(135deg,#050816,#111827)",

    padding: "30px"
  },

  box: {

    width: "600px",

    padding: "35px",

    borderRadius: "24px",

    background:
      "rgba(255,255,255,0.06)",

    backdropFilter: "blur(14px)"
  },

  title: {

    color: "white",

    fontSize: "34px"
  },

  sub: {

    color: "#cbd5e1",

    marginBottom: "25px"
  },

  infoBox: {

    background:
      "rgba(255,255,255,0.05)",

    padding: "15px",

    borderRadius: "14px",

    marginBottom: "20px",

    color: "white"
  },

  input: {

    width: "100%",

    padding: "14px",

    marginBottom: "18px",

    borderRadius: "12px",

    border: "none",

    background:
      "rgba(255,255,255,0.08)",

    color: "white"
  },

  fileBox: {

    color: "#cbd5e1",

    marginBottom: "20px"
  },

  btn: {

    width: "100%",

    padding: "14px",

    border: "none",

    borderRadius: "12px",

    background:
      "linear-gradient(135deg,#06b6d4,#8b5cf6)",

    color: "white",

    fontWeight: "600",

    cursor: "pointer"
  }

};