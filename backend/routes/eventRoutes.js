const express = require("express");

const router = express.Router();

const Event = require("../models/Event");

// =====================================
// ✅ DEFAULT EVENTS
// =====================================

const defaultEvents = [

  { title: "🔥 PAHAL" },

  { title: "✈️ Trips" },

  { title: "⚽ Sports" },

  { title: "🎭 Cultural" },

  { title: "📚 Academic" }

];

// =====================================
// ✅ GET EVENTS
// =====================================

router.get("/", async (req, res) => {

  try {

    let events =
      await Event.find()
      .sort({ createdAt: 1 });

    // IF DATABASE EMPTY
    // INSERT DEFAULT EVENTS

    if (events.length === 0) {

      await Event.insertMany(
        defaultEvents
      );

      events =
        await Event.find()
        .sort({ createdAt: 1 });

    }

    res.json(events);

  }

  catch (err) {

    console.log(err);

    res.status(500).json({
      success: false
    });

  }

});

// =====================================
// ✅ ADD EVENT
// =====================================

router.post("/add", async (req, res) => {

  try {

    const { title } = req.body;

    if (!title) {

      return res.status(400).json({

        success: false,

        message:
          "Title Required"

      });

    }

    const newEvent =
      new Event({

        title

      });

    await newEvent.save();

    res.json({

      success: true,

      message:
        "Event Added"

    });

  }

  catch (err) {

    console.log(err);

    res.status(500).json({

      success: false

    });

  }

});

// =====================================
// ✅ UPDATE EVENT
// =====================================

router.put("/:id", async (req, res) => {

  try {

    const { title } = req.body;

    await Event.findByIdAndUpdate(

      req.params.id,

      { title }

    );

    res.json({

      success: true,

      message:
        "Event Updated"

    });

  }

  catch (err) {

    console.log(err);

    res.status(500).json({

      success: false

    });

  }

});

// =====================================
// ✅ DELETE EVENT
// =====================================

router.delete("/:id", async (req, res) => {

  try {

    await Event.findByIdAndDelete(
      req.params.id
    );

    res.json({

      success: true,

      message:
        "Event Deleted"

    });

  }

  catch (err) {

    console.log(err);

    res.status(500).json({

      success: false

    });

  }

});

module.exports = router;