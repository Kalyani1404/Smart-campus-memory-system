import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

const EventsPage = () => {

  // =====================================
  // STATES
  // =====================================

  const [events, setEvents] =
    useState([]);

  const [newEvent, setNewEvent] =
    useState("");

  const [editValues, setEditValues] =
    useState({});

  // =====================================
  // FETCH EVENTS
  // =====================================

  const fetchEvents =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/events"
          );

        setEvents(res.data);

        // SEPARATE INPUT VALUE
        // FOR EACH EVENT

        const temp = {};

        res.data.forEach((event) => {

          temp[event._id] =
            event.title;

        });

        setEditValues(temp);

      }

      catch (err) {

        console.log(err);

      }

    };

  useEffect(() => {

    fetchEvents();

  }, []);

  // =====================================
  // ADD EVENT
  // =====================================

  const addEvent =
    async () => {

      if (!newEvent.trim()) {

        alert(
          "Enter Event Name"
        );

        return;

      }

      try {

        await axios.post(

          "http://localhost:5000/api/events/add",

          {

            title: newEvent

          }

        );

        alert(
          "✅ Event Added"
        );

        setNewEvent("");

        fetchEvents();

      }

      catch (err) {

        console.log(err);

        alert(
          "❌ Add Failed"
        );

      }

    };

  // =====================================
  // UPDATE EVENT
  // =====================================

  const updateEvent =
    async (id) => {

      try {

        await axios.put(

          `http://localhost:5000/api/events/${id}`,

          {

            title:
              editValues[id]

          }

        );

        alert(
          "✅ Event Updated"
        );

        fetchEvents();

      }

      catch (err) {

        console.log(err);

        alert(
          "❌ Update Failed"
        );

      }

    };

  // =====================================
  // DELETE EVENT
  // =====================================

  const deleteEvent =
    async (id) => {

      try {

        await axios.delete(

          `http://localhost:5000/api/events/${id}`

        );

        alert(
          "🗑️ Event Deleted"
        );

        fetchEvents();

      }

      catch (err) {

        console.log(err);

        alert(
          "❌ Delete Failed"
        );

      }

    };

  return (

    <div style={styles.container}>

      <h1 style={styles.heading}>
        🎉 Manage Events
      </h1>

      {/* ================================= */}
      {/* ADD EVENT */}
      {/* ================================= */}

      <div style={styles.addBox}>

        <input

          type="text"

          placeholder="Add New Event"

          value={newEvent}

          onChange={(e) =>
            setNewEvent(
              e.target.value
            )
          }

          style={styles.input}
        />

        <button

          onClick={addEvent}

          style={styles.addBtn}
        >

          Add Event

        </button>

      </div>

      {/* ================================= */}
      {/* EVENT CARDS */}
      {/* ================================= */}

      <div style={styles.grid}>

        {

          events.map((event) => (

            <div

              key={event._id}

              style={styles.card}
            >

              <h2 style={styles.title}>

                {event.title}

              </h2>

              {/* EDIT INPUT */}

              <input

                type="text"

                value={
                  editValues[event._id] || ""
                }

                onChange={(e) =>

                  setEditValues({

                    ...editValues,

                    [event._id]:
                      e.target.value

                  })

                }

                style={styles.editInput}
              />

              {/* BUTTONS */}

              <div style={styles.btnRow}>

                <button

                  onClick={() =>

                    updateEvent(
                      event._id
                    )

                  }

                  style={styles.updateBtn}
                >

                  Update

                </button>

                <button

                  onClick={() =>

                    deleteEvent(
                      event._id
                    )

                  }

                  style={styles.deleteBtn}
                >

                  Delete

                </button>

              </div>

            </div>

          ))

        }

      </div>

    </div>

  );

};

export default EventsPage;

// =====================================
// STYLES
// =====================================

const styles = {

  container: {

    minHeight: "100vh",

    padding: "40px",

    background:
      "linear-gradient(135deg,#050816,#0f172a)"
  },

  heading: {

    color: "white",

    fontSize: "42px",

    marginBottom: "35px"
  },

  addBox: {

    display: "flex",

    gap: "15px",

    marginBottom: "35px",

    flexWrap: "wrap"
  },

  input: {

    flex: 1,

    minWidth: "250px",

    padding: "15px",

    borderRadius: "12px",

    border: "none",

    outline: "none",

    background:
      "rgba(255,255,255,0.08)",

    color: "white"
  },

  addBtn: {

    padding: "15px 25px",

    border: "none",

    borderRadius: "12px",

    background:
      "linear-gradient(135deg,#06b6d4,#8b5cf6)",

    color: "white",

    cursor: "pointer"
  },

  grid: {

    display: "grid",

    gridTemplateColumns:
      "repeat(auto-fit,minmax(300px,1fr))",

    gap: "25px"
  },

  card: {

    padding: "25px",

    borderRadius: "24px",

    background:
      "rgba(255,255,255,0.06)",

    border:
      "1px solid rgba(255,255,255,0.08)"
  },

  title: {

    color: "white",

    marginBottom: "18px"
  },

  editInput: {

    width: "100%",

    padding: "14px",

    borderRadius: "12px",

    border: "none",

    outline: "none",

    background:
      "rgba(255,255,255,0.08)",

    color: "white",

    marginBottom: "20px",

    boxSizing: "border-box"
  },

  btnRow: {

    display: "flex",

    gap: "12px"
  },

  updateBtn: {

    flex: 1,

    padding: "13px",

    border: "none",

    borderRadius: "12px",

    background: "#10b981",

    color: "white",

    cursor: "pointer"
  },

  deleteBtn: {

    flex: 1,

    padding: "13px",

    border: "none",

    borderRadius: "12px",

    background: "#ef4444",

    color: "white",

    cursor: "pointer"
  }

};