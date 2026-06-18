const express = require("express");

const router = express.Router();

// ====================================
// ✅ DUMMY ATTENDANCE DATA
// ====================================

router.get("/", async (req, res) => {

  try {

    res.json([

      {
        week: "W1",
        percentage: 82
      },

      {
        week: "W2",
        percentage: 76
      },

      {
        week: "W3",
        percentage: 91
      },

      {
        week: "W4",
        percentage: 88
      }

    ]);

  }

  catch (err) {

    res.status(500).json({

      error: err.message

    });

  }

});

module.exports = router;