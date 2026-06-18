import React, { useState } from "react";

const CommentSection = () => {

  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const addComment = () => {
    setComments([...comments, comment]);
    setComment("");
  };

  return (
    <div>

      <h3>Comments</h3>

      <input 
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write comment"
      />

      <button onClick={addComment}>Post</button>

      {comments.map((c, i) => (
        <p key={i}>{c}</p>
      ))}

    </div>
  );
};

export default CommentSection;