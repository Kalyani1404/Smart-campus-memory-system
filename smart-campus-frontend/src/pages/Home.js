// src/pages/Home.js

import React, {
  useEffect,
  useState
} from "react";

import "../styles/home.css";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

// ✅ IMPORT IMAGE
import HomeImage from "../Homess.jpeg";

const Home = () => {

  const navigate =
    useNavigate();

  const [events, setEvents] =
    useState([]);

  const [graphData] =
    useState([

      {
        year: "2023",
        funds: 40000,
        attendance: 22000
      },

      {
        year: "2024",
        funds: 55000,
        attendance: 30000
      },

      {
        year: "2025",
        funds: 70000,
        attendance: 42000
      },

      {
        year: "2026",
        funds: 90000,
        attendance: 50000
      }

    ]);

  const fetchEvents =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/events"
          );

        setEvents(res.data);

      }

      catch (err) {

        console.log(err);

      }

    };

  useEffect(() => {

    fetchEvents();

  }, []);

  return (

    <div className="home">

      <div className="hero">

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
        >

          <div className="badge">
            🎓 Smart Campus System
          </div>

          <h1>
            Capture, Share & Relive
            <br />
            <span>Campus Memories</span>
          </h1>

          <p>
            A modern platform where students and faculty connect through memories,
            academics, and campus life — all in one place.
          </p>

          <div className="hero-buttons">

            <button onClick={() => navigate("/upload")}>
              ➕ Share Memory
            </button>

            <button
              onClick={() => navigate("/trip-map")}
              className="outline"
            >
              📍 Explore Map
            </button>

          </div>

        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ width: "100%" }}
        >

          <div className="glass-card large">

            <h3 style={{ color: "white", marginBottom: "18px" }}>
              📸 Latest Memory
            </h3>

            <img
              src={HomeImage}
              alt="Latest Memory"
              style={{
                width: "100%",
                height: "420px",
                objectFit: "cover",
                borderRadius: "20px"
              }}
            />

            <p style={{
              marginTop: "14px",
              color: "#e2e8f0",
              textAlign: "center"
            }}>
              Carnival Night 2025
            </p>

          </div>

        </motion.div>

      </div>

      <div className="content-modern">

        <div className="glass-panel">

          <h3>🔥 Trending Categories</h3>

          <div className="trend-list">

            {events.length > 0 ? events.map((event) => (
              <div
                key={event._id}
                onClick={() => navigate(`/category/${event.title}`)}
              >
                {event.title}
              </div>
            )) : (
              <>
                <div>🔥 PAHAL</div>
                <div>✈️ Trips</div>
                <div>⚽ Sports</div>
                <div>🎭 Cultural</div>
                <div>📚 Academic</div>
              </>
            )}

          </div>

        </div>

        <div className="glass-panel highlight">

          <h3>💡 Campus Insight</h3>

          <p>
            Smart Campus Memory System helps students preserve their journey —
            from first day to graduation — in a digital story format.
          </p>

          <div className="stats">

            <div><h2>120+</h2><p>Memories</p></div>
            <div><h2>{events.length || 5}+</h2><p>Events</p></div>
            <div><h2>300+</h2><p>Students</p></div>

          </div>

        </div>

        <div className="glass-panel">

          <h3>📌 Recent Events</h3>

          <div className="activity">

            {events.length > 0 ? events.slice(0, 4).map((event) => (
              <div key={event._id}>
                🎉 {event.title}
              </div>
            )) : (
              <>
                <div>🎉 🔥 PAHAL</div>
                <div>🎉 ⚽ Sports</div>
                <div>🎉 🎭 Cultural</div>
              </>
            )}

          </div>

        </div>

      </div>

      {/* ===================================== */}
      {/* ✅ GRAPH SECTION (CENTERED + SMALL CARD) */}
      {/* ===================================== */}

      <motion.div

        className="glass-panel"

        initial={{ opacity: 0, y: 40 }}

        animate={{ opacity: 1, y: 0 }}

        transition={{ duration: 0.6 }}

        style={{
          marginTop: "20px",
          padding: "12px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.08)",
          maxWidth: "750px",
          marginLeft: "auto",
          marginRight: "auto"
        }}

      >

        <h2
          style={{
            color: "white",
            marginBottom: "10px",
            fontSize: "16px",
            textAlign: "center"
          }}
        >
          📊 Year Wise Funds & Attendance
        </h2>

        <div style={{ width: "100%", height: "210px" }}>

          <ResponsiveContainer>

            <BarChart
              data={graphData}
              margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(148,163,184,0.2)"
              />

              <XAxis dataKey="year" stroke="#e2e8f0" fontSize={11} />

              <YAxis stroke="#e2e8f0" fontSize={11} domain={[0, 100000]} />

              <Tooltip />

              <Legend />

              <defs>
                <linearGradient id="funds" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#5b21b6" stopOpacity={0.7} />
                </linearGradient>

                <linearGradient id="attendance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#0e7490" stopOpacity={0.7} />
                </linearGradient>
              </defs>

              <Bar
                dataKey="funds"
                fill="url(#funds)"
                name="Funds"
                radius={[6, 6, 0, 0]}
                barSize={14}
              />

              <Bar
                dataKey="attendance"
                fill="url(#attendance)"
                name="Attendance"
                radius={[6, 6, 0, 0]}
                barSize={14}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </motion.div>

      <div className="feature-strip bottom-strip">

        <div className="feature">
          <h4>📚 Academics</h4>
          <p>Notes, assignments & results</p>
        </div>

        <div className="feature">
          <h4>📸 Memories</h4>
          <p>Share campus moments</p>
        </div>

        <div className="feature">
          <h4>🎉 Events</h4>
          <p>Fests, trips & activities</p>
        </div>

      </div>

    </div>
  );
};

export default Home;