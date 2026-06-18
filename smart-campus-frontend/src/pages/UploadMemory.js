import React, {
  useState,
  useEffect
} from "react";

import axios from "axios";

const UploadMemory = () => {

  // =====================================
  // USER DATA
  // =====================================

  const userName =
    localStorage.getItem("userName") || "";

  const userEmail =
    localStorage.getItem("userEmail") || "";

  const userClass =
    localStorage.getItem("className") || "";

  // =====================================
  // STATES
  // =====================================

  const [desc, setDesc] =
    useState("");

  const [eventName, setEventName] =
    useState("");

  const [media, setMedia] =
    useState(null);

  const [preview, setPreview] =
    useState("");

  const [captions, setCaptions] =
    useState("");

  const [events, setEvents] =
    useState([]);

  const [loadingCaption, setLoadingCaption] =
    useState(false);

  const [uploading, setUploading] =
    useState(false);

  // =====================================
  // FETCH EVENTS
  // =====================================

  useEffect(() => {

    fetchEvents();

  }, []);

  const fetchEvents = async () => {

    try {

      const res =
        await axios.get(
          "http://localhost:5000/api/events"
        );

      setEvents(res.data);

    }

    catch (err) {

      console.log(err);

      setEvents([
        { title: "🔥 PAHAL" },
        { title: "✈️ Trips" },
        { title: "⚽ Sports" },
        { title: "🎭 Cultural" },
        { title: "📚 Academic" }
      ]);

    }

  };

  // =====================================
  // FILE SELECT
  // =====================================

  const handleMedia = (e) => {

    const file =
      e.target.files[0];

    if (!file) return;

    setMedia(file);

    setPreview(
      URL.createObjectURL(file)
    );

  };

  // =====================================
  // AI CAPTION GENERATOR
  // =====================================

  const generateCaptions =
    async () => {

      if (!desc || !eventName) {

        alert(
          "Please select event and write description first"
        );

        return;

      }

      try {

        setLoadingCaption(true);

        setCaptions("");

        const res =
          await axios.post(
            "http://localhost:5000/api/ai/generate-caption",
            {
              imageDescription:
                `${eventName} ${desc}`
            }
          );

        console.log("AI RESPONSE:", res.data);

        // =========================
        // HANDLE RESPONSE
        // =========================

        let generatedCaption = "";

        if (
          typeof res.data === "string"
        ) {

          generatedCaption =
            res.data;

        }

        else if (
          res.data.caption
        ) {

          generatedCaption =
            res.data.caption;

        }

        else if (
          res.data.captions
        ) {

          generatedCaption =
            res.data.captions;

        }

        else if (
          res.data.result
        ) {

          generatedCaption =
            res.data.result;

        }

        else {

          generatedCaption =
            "✨ Amazing campus memory with beautiful moments.";

        }

        setCaptions(
          generatedCaption
        );

        // OPTIONAL:
        // AUTO ADD TO DESCRIPTION

        setDesc(
          prev =>
            prev +
            "\n\n" +
            generatedCaption
        );

      }

      catch (err) {

        console.log(
          "AI ERROR:",
          err.response?.data ||
          err.message
        );

        setCaptions(
          "❌ AI server not responding"
        );

      }

      finally {

        setLoadingCaption(false);

      }

    };

  // =====================================
  // UPLOAD MEMORY
  // =====================================

  const handleUpload =
    async () => {

      if (
        !eventName ||
        !desc ||
        !media
      ) {

        alert(
          "Please fill all fields"
        );

        return;

      }

      try {

        setUploading(true);

        const formData =
          new FormData();

        formData.append(
          "name",
          userName
        );

        formData.append(
          "email",
          userEmail
        );

        formData.append(
          "className",
          userClass
        );

        formData.append(
          "eventName",
          eventName
        );

        formData.append(
          "desc",
          desc
        );

        formData.append(
          "media",
          media
        );

        const res =
          await axios.post(
            "http://localhost:5000/api/memory/upload",
            formData,
            {
              headers: {
                "Content-Type":
                  "multipart/form-data"
              }
            }
          );

        console.log(res.data);

        alert(
          "✅ Memory Sent To Admin"
        );

        // RESET

        setDesc("");
        setMedia(null);
        setPreview("");
        setCaptions("");
        setEventName("");

      }

      catch (err) {

        console.log(
          "UPLOAD ERROR:",
          err.response?.data ||
          err.message
        );

        alert(
          "❌ Upload Failed"
        );

      }

      finally {

        setUploading(false);

      }

    };

  return (

    <div className="upload-root">

      <div className="upload-dock">

        <h1>
          📤 Upload Campus Memory
        </h1>

        {/* USER */}

        <div className="user-box">

          <div>
            <span>Name</span>
            <h3>{userName}</h3>
          </div>

          <div>
            <span>Email</span>
            <h3>{userEmail}</h3>
          </div>

          <div>
            <span>Class</span>
            <h3>{userClass}</h3>
          </div>

        </div>

        {/* EVENTS */}

        <h3>
          🎯 Select Event
        </h3>

        <div className="event-grid">

          {events.map((event, i) => (

            <div
              key={i}
              className={
                eventName === event.title
                  ? "event-card active"
                  : "event-card"
              }
              onClick={() =>
                setEventName(
                  event.title
                )
              }
            >

              {event.title}

            </div>

          ))}

        </div>

        {/* PREVIEW */}

        <div className="media-stage">

          {

            preview ? (

              media.type.includes("image")

                ? (
                  <img
                    src={preview}
                    alt=""
                  />
                )

                : (
                  <video
                    src={preview}
                    controls
                  />
                )

            ) : (

              <div className="empty">

                Choose Image / Video

              </div>

            )

          }

        </div>

        {/* FILE */}

        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleMedia}
        />

        {/* DESCRIPTION */}

        <textarea
          placeholder="Write memory description..."
          value={desc}
          onChange={(e) =>
            setDesc(
              e.target.value
            )
          }
        />

        {/* AI BUTTON */}

        <button
          className="ai-btn"
          onClick={generateCaptions}
        >

          {

            loadingCaption

              ? "Generating AI Caption..."

              : "🤖 Generate AI Caption"

          }

        </button>

        {/* AI RESULT */}

        {

          captions && (

            <div className="caption-box">

              {captions}

            </div>

          )

        }

        {/* UPLOAD */}

        <button
          className="upload-btn"
          onClick={handleUpload}
        >

          {

            uploading

              ? "Uploading..."

              : "🚀 Send To Admin"

          }

        </button>

      </div>

      <style>{`

        body{
          margin:0;
        }

        .upload-root{
          min-height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          background:#0f172a;
          padding:30px;
          font-family:Poppins;
        }

        .upload-dock{
          width:850px;
          background:#111827;
          padding:30px;
          border-radius:20px;
          color:white;
        }

        .user-box{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
          gap:15px;
          margin:20px 0;
        }

        .user-box div{
          background:#1e293b;
          padding:15px;
          border-radius:15px;
        }

        .event-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
          gap:15px;
          margin:20px 0;
        }

        .event-card{
          padding:15px;
          background:#1e293b;
          border-radius:15px;
          cursor:pointer;
          text-align:center;
        }

        .active{
          background:#8b5cf6;
        }

        .media-stage{
          height:300px;
          background:#1e293b;
          border-radius:20px;
          overflow:hidden;
          margin-bottom:20px;
          display:flex;
          justify-content:center;
          align-items:center;
        }

        .media-stage img,
        .media-stage video{
          width:100%;
          height:100%;
          object-fit:cover;
        }

        input,
        textarea{
          width:100%;
          padding:15px;
          margin-bottom:15px;
          border:none;
          border-radius:12px;
          background:#1e293b;
          color:white;
        }

        textarea{
          min-height:120px;
          resize:none;
        }

        .ai-btn,
        .upload-btn{
          width:100%;
          padding:15px;
          border:none;
          border-radius:15px;
          color:white;
          font-weight:bold;
          cursor:pointer;
          margin-top:10px;
        }

        .ai-btn{
          background:#f59e0b;
        }

        .upload-btn{
          background:#8b5cf6;
        }

        .caption-box{
          margin-top:15px;
          background:#1e293b;
          padding:15px;
          border-radius:15px;
          line-height:1.7;
        }

      `}</style>

    </div>

  );

};

export default UploadMemory;