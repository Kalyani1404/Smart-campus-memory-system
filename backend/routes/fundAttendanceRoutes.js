const express = require("express");

const router = express.Router();

const FundAttendance =
  require("../models/FundAttendance");


// ==============================
// ADD DATA
// ==============================

router.post("/add", async (req, res) => {

  try {

    const {
      year,
      funds,
      attendance
    } = req.body;

    const existing =
      await FundAttendance.findOne({
        year
      });

    if (existing) {

      existing.funds = funds;
      existing.attendance =
        attendance;

      await existing.save();

      return res.json(existing);

    }

    const newData =
      new FundAttendance({

        year,
        funds,
        attendance

      });

    await newData.save();

    res.json(newData);

  }

  catch (err) {

    res.status(500).json({
      message: err.message
    });

  }

});


// ==============================
// GET DATA
// ==============================

router.get("/", async (req, res) => {

  try {

    const data =
      await FundAttendance.find();

    res.json(data);

  }

  catch (err) {

    res.status(200).json({
      message: err.message
    });

  }

});

module.exports = router;