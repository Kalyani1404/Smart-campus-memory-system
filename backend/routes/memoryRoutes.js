const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const Memory = require("../models/Memory");

// =====================================
// CREATE UPLOADS FOLDER
// =====================================

if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

// =====================================
// MULTER STORAGE
// =====================================

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// =====================================
// UPLOAD MEMORY
// =====================================

router.post("/upload", upload.single("media"), async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }

    const newMemory = new Memory({
      name: req.body.name,
      email: req.body.email,
      className: req.body.className,
      eventName: req.body.eventName,
      desc: req.body.desc,
      media: req.file.filename,
      mediaType: req.file.mimetype,
      status: "Pending"
    });

    await newMemory.save();

    res.status(200).json({
      success: true,
      message: "Memory Uploaded Successfully"
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Upload Failed"
    });
  }
});

// =====================================
// GET ALL MEMORIES (FIXED CONNECTION)
// =====================================

router.get("/", async (req, res) => {
  try {
    const memories = await Memory.find().sort({ createdAt: -1 });
    res.status(200).json(memories);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Error Fetching Memories"
    });
  }
});

// =====================================
// APPROVE MEMORY
// =====================================

router.put("/approve/:id", async (req, res) => {
  try {
    await Memory.findByIdAndUpdate(req.params.id, {
      status: "Approved"
    });

    res.status(200).json({
      success: true,
      message: "Memory Approved"
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false
    });
  }
});

// =====================================
// ❌ FIX ADDED: REJECT MEMORY (MISSING BEFORE)
// =====================================

router.put("/reject/:id", async (req, res) => {
  try {
    await Memory.findByIdAndUpdate(req.params.id, {
      status: "Rejected"
    });

    res.status(200).json({
      success: true,
      message: "Memory Rejected"
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false
    });
  }
});

// =====================================
// DELETE MEMORY
// =====================================

router.delete("/delete/:id", async (req, res) => {
  try {
    await Memory.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Memory Deleted"
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false
    });
  }
});

module.exports = router;