const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

  fullname: String,

  rollNo: String,

  prn: String,

  className: String,

  department: String,

  email: String

}, {
  timestamps: true
});

module.exports = mongoose.model("Student", studentSchema);