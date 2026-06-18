import React, { useEffect, useState } from "react";

const AssignmentsPage = () => {

  const [assignments, setAssignments] = useState([]);

  useEffect(() => {

    const savedAssignments =
      JSON.parse(
        localStorage.getItem("adminAssignments")
      ) || [];

    setAssignments(savedAssignments);

  }, []);

  return (

    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#0f172a",
        color: "white"
      }}
    >

      <h1>📝 Assignments</h1>

      <div style={{ marginTop: "30px" }}>

        {assignments.length > 0 ? (

          assignments.map((a, index) => (

            <div
              key={index}
              style={{
                background: "#1e293b",
                padding: "20px",
                marginBottom: "15px",
                borderRadius: "12px"
              }}
            >
              📌 {a}
            </div>

          ))

        ) : (

          <p>No Assignments Added</p>

        )}

      </div>

    </div>

  );
};

export default AssignmentsPage;