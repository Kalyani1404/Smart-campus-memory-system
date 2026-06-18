const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  week: String,
  percentage: Number
});

module.exports = mongoose.model("Attendance", attendanceSchema);