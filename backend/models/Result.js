const mongoose = require("mongoose");

const resultSchema =
  new mongoose.Schema(
    {
      studentName: String,

      studentEmail: String,

      pdf: String,

      percentage: Number,

      resultStatus: {
        type: String,
        default: "PASS"
      },

      stars: String
    },

    {
      timestamps: true
    }
  );

module.exports =
  mongoose.model(
    "Result",
    resultSchema
  );