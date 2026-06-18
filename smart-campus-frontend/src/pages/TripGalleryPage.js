import React from "react";
import { useParams } from "react-router-dom";
import "../styles/category.css";
import { motion } from "framer-motion";

const TripGalleryPage = () => {

  const { place } = useParams();

  const images = Array(10).fill({
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  });

  return (
    <div className="category-page">

      <h1 className="category-title">✨ {place.toUpperCase()} Memories ✨</h1>

      <div className="card-container">

        {images.map((img, i) => (
          <motion.div
            key={i}
            className="memory-card-new"
            whileHover={{ scale: 1.08 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img src={img.image} alt="" />

            <div className="content">
              <h3>Trip Memory {i + 1}</h3>
              <p>Beautiful moments captured</p>
              <div className="actions">❤️ Like</div>
            </div>

          </motion.div>
        ))}

      </div>

    </div>
  );
};

export default TripGalleryPage;