import React, { useState } from "react";

const MemoryDetails = () => {

  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const addComment = () => {
    if (!text) return;
    setComments([...comments, text]);
    setText("");
  };

  return (
    <div className="details-page">

      <div className="details-card">

        <img
          src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b"
          alt=""
        />

        <h2>Annual Day Celebration</h2>

        <p className="tag">Event • 2024</p>

        <div className="likes">❤️ 10 Likes</div>

        <div className="comment-section">

          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write comment"
          />

          <button onClick={addComment}>Post</button>

          {comments.map((c, i) => (
            <p key={i}>💬 {c}</p>
          ))}

        </div>

      </div>

    </div>
  );
};

export default MemoryDetails;