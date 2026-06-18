const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  role: {
    type: String,
    default: "student"
  },

  name: String,

  email: {
    type: String,
    unique: true
  },

  password: String,

  // STUDENT
  rollNo: String,

  prn: String,

  className: String,

  // ADMIN
  adminId: String,

  department: String

});

module.exports =
  mongoose.model(
    "User",
    userSchema
  );