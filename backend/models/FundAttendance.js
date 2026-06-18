const mongoose = require("mongoose");

const fundAttendanceSchema =
  new mongoose.Schema({

    year: String,

    funds: Number,

    attendance: Number

  });

module.exports =
  mongoose.model(
    "FundAttendance",
    fundAttendanceSchema
  );