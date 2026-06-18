import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/category.css";

import Pahal1 from "../Pahal1.jpeg";
import Pahal2 from "../Pahal2.jpeg";
import Pahal3 from "../Pahal3.jpeg";
import Pahal4 from "../Pahal4.jpeg";

// ==============================
// ✅ SPORT IMAGES
// ==============================
import Sport1 from "../Sport1.jpeg";
import Sport2 from "../Sport2.jpeg";
import Sport3 from "../Sport3.jpeg";
import Sport4 from "../Sport4.jpeg";
import Sport5 from "../Sport5.jpeg";
import Sport6 from "../Sport6.jpeg";
import Sport7 from "../Sport7.jpeg";
import Sport8 from "../Sport8.jpeg";

// ==============================
// ✅ TRIP IMAGES (ADDED FIX)
// ==============================
import Trip1 from "../Trip1.jpeg";
import Trip2 from "../Trip2.jpeg";
import Trip3 from "../Trip3.jpeg";
import Trip4 from "../Trip4.jpeg";
import Trip5 from "../Trip5.jpeg";
import Trip6 from "../Trip6.jpeg";
import Trip7 from "../Trip7.jpeg";
import Trip8 from "../Trip8.jpeg";
import Trip9 from "../Trip9.jpeg";
import Trip10 from "../Trip10.jpeg";
import Trip11 from "../Trip11.jpeg";
import Trip12 from "../Trip12.jpeg";
import Trip13 from "../Trip13.jpeg";

const CategoryPage = () => {

  const { name } = useParams();

  const decodedName = decodeURIComponent(name || "");

  const normalize = (str) =>
    (str || "")
      .toLowerCase()
      .replace(/[^a-z]/g, "")
      .trim();

  const [likes, setLikes] = useState({});
  const [comments, setComments] = useState({});
  const [inputs, setInputs] = useState({});
  const [yearFilter, setYearFilter] = useState("All");

  // =========================================
  // IMAGES
  // =========================================
  const images = {
    Pahal: [Pahal1, Pahal2, Pahal3, Pahal4],

    // ==============================
    // TRIPS (NOW USING YOUR IMAGES)
    // ==============================
    Trips: [
      Trip1,
      Trip2,
      Trip3,
      Trip4,
      Trip5,
      Trip6,
      Trip7,
      Trip8,
      Trip9,
      Trip10,
      Trip11,
      Trip12,
      Trip13
    ],

    Sports: [
      Sport1,
      Sport2,
      Sport3,
      Sport4,
      Sport5,
      Sport6,
      Sport7,
      Sport8
    ],

    Cultural: [
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200",
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200",
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?w=1200",
    ],

    Academic: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200",
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=1200",
    ]
  };

  const memories = [
    ...Array.from({ length: 15 }, (_, i) => ({
      id: i,
      category: "Pahal",
      title: "PAHAL Event",
      image: images.Pahal[i % images.Pahal.length],
      year: ["2025", "2024", "2023"][i % 3],
      desc: ["Management Event", "Fun Event", "Campus Celebration"][i % 3]
    })),

    ...Array.from({ length: 15 }, (_, i) => ({
      id: 100 + i,
      category: "Trips",
      title: "Adventure Trip",
      image: images.Trips[i % images.Trips.length],
      year: ["2025", "2024"][i % 2],
      desc: ["Beach Tour", "Mountain Adventure", "Nature Experience"][i % 3]
    })),

    ...Array.from({ length: 15 }, (_, i) => ({
      id: 200 + i,
      category: "Sports",
      title: "Sports Championship",
      image: images.Sports[i % images.Sports.length],
      year: ["2025", "2024"][i % 2],
      desc: "Sports Competition"
    })),

    ...Array.from({ length: 15 }, (_, i) => ({
      id: 300 + i,
      category: "Cultural",
      title: "Cultural Celebration",
      image: images.Cultural[i % images.Cultural.length],
      year: ["2025", "2024"][i % 2],
      desc: "Traditional Celebration"
    }))
  ];

  const filteredData = memories.filter((m) => {
    return (
      normalize(m.category) === normalize(decodedName) &&
      (yearFilter === "All" || m.year === yearFilter)
    );
  });

  const handleLike = (id) => {
    setLikes({
      ...likes,
      [id]: (likes[id] || 0) + 1
    });
  };

  const handleInputChange = (id, value) => {
    setInputs({
      ...inputs,
      [id]: value
    });
  };

  const handleComment = (id) => {
    if (!inputs[id]) return;

    setComments({
      ...comments,
      [id]: [...(comments[id] || []), inputs[id]]
    });

    setInputs({
      ...inputs,
      [id]: ""
    });
  };

  return (
    <div className="memory-page">

      <div className="hero-section">
        <motion.h1>
          {decodedName} Memories
        </motion.h1>
      </div>

      <div className="filter-wrapper">
        <select onChange={(e) => setYearFilter(e.target.value)}>
          <option>All</option>
          <option>2025</option>
          <option>2024</option>
          <option>2023</option>
        </select>
      </div>

      <div className="memory-grid">

        {filteredData.length > 0 ? (
          filteredData.map((m, index) => (
            <motion.div
              key={m.id}
              className="memory-card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.04 }}
            >

              <div className="image-box">
                <img src={m.image} alt={m.title} />
                <div className="card-overlay">{m.category}</div>
              </div>

              <div className="card-content">

                <h3>{m.title}</h3>
                <p>{m.desc}</p>

                <div className="action-section">
                  <button onClick={() => handleLike(m.id)}>
                    ❤️ {likes[m.id] || 0}
                  </button>
                </div>

                <div className="comment-section">
                  <input
                    value={inputs[m.id] || ""}
                    onChange={(e) =>
                      handleInputChange(m.id, e.target.value)
                    }
                    placeholder="Write comment..."
                  />

                  <button onClick={() => handleComment(m.id)}>
                    Post
                  </button>
                </div>

                <div className="comment-list">
                  {(comments[m.id] || []).map((c, i) => (
                    <div key={i}>💬 {c}</div>
                  ))}
                </div>

              </div>

            </motion.div>
          ))
        ) : (
          <h2 style={{ color: "white" }}>No Memories Found</h2>
        )}

      </div>

    </div>
  );
};

export default CategoryPage;