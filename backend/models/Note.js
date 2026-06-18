const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true,
  },

  adminName: {
    type: String,
    required: true,
  },

  file: {
    type: String,
    required: true,
  },

  fileType: {
    type: String,
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Note", noteSchema);