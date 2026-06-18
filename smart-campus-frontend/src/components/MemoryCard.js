import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";

const MemoryCard = ({ memory }) => {

  const navigate = useNavigate();
  const [likes, setLikes] = useState(0);

  return (
    <div className="modern-card">

      <div className="image-wrapper">
        <img
          src={memory.image}
          alt="memory"
          onClick={() => navigate(`/memory/${memory.id}`)}
        />
        <div className="overlay">
          <span>{memory.category}</span>
        </div>
      </div>

      <div className="card-body">

        <h3>{memory.title}</h3>

        <p className="sub-text">
          {memory.category} • {memory.year}
        </p>

        <div className="card-footer">

          <button
            className="like-btn"
            onClick={() => setLikes(likes + 1)}
          >
            ❤️ {likes}
          </button>

          <span className="comment-count">
            💬 {memory.comments?.length || 0}
          </span>

        </div>

      </div>

    </div>
  );
};

export default MemoryCard;