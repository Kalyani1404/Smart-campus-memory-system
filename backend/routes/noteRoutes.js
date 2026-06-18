const express = require("express");
const router = express.Router();
const Note = require("../models/Note");
const fs = require("fs");
const path = require("path");

// ===============================
// ✅ ADD NOTE (FIXED FILE SAVE)
// ===============================
router.post("/add", async (req, res) => {
  try {
    const { subject, adminName, file, fileType } = req.body;

    // extract base64 data
    const matches = file.match(/^data:(.+);base64,(.+)$/);

    if (!matches) {
      return res.status(400).json({ error: "Invalid file format" });
    }

    const ext = fileType.split("/")[1] || "pdf";
    const fileName = Date.now() + "." + ext;

    const filePath = path.join(__dirname, "../uploads", fileName);

    fs.writeFileSync(filePath, matches[2], "base64");

    const fileUrl = `http://localhost:5000/uploads/${fileName}`;

    const newNote = new Note({
      subject,
      adminName,
      file: fileUrl,   // ✅ STORE URL NOT BASE64
      fileType,
    });

    await newNote.save();

    res.status(201).json({
      message: "Note Uploaded Successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});


// ====================================
// ✅ GET NOTES
// ====================================

router.get(
  "/",
  async (req, res) => {

    try {

      const notes =
        await Note.find();

      res.json(notes);

    }

    catch (err) {

      res.status(500).json({

        error:
          err.message

      });

    }

  }
);

module.exports = router;