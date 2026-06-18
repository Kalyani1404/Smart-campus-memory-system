const express = require("express");

const router = express.Router();

// ==========================================
// ✅ AI CAPTION GENERATOR
// ==========================================

router.post(

  "/generate-caption",

  async (req, res) => {

    try {

      const { imageDescription } = req.body;

      console.log(
        "AI REQUEST:",
        imageDescription
      );

      const captions = `

💙 Emotional:
Unforgettable memories with my college family.

😂 Funny:
Attendance was temporary, memories are permanent.

🎓 Formal:
A valuable academic and social campus experience.

📸 Instagram:
From lectures to laughter — this is campus life ✨

`;

      res.status(200).json({

        success: true,

        captions

      });

    }

    catch (err) {

      console.log(err);

      res.status(500).json({

        success: false,

        message:
          "Caption generation failed ❌"

      });

    }

  }

);

// ==========================================
// ✅ AI MEMORY STORY MODE
// ==========================================

router.post(

  "/memory-story",

  async (req, res) => {

    try {

      const story = `

This appears to be a beautiful campus memory filled with friendship,
joy, and unforgettable moments together.
The image reflects strong bonding and happy student life experiences.

`;

      res.status(200).json({

        success: true,

        story

      });

    }

    catch (err) {

      console.log(err);

      res.status(500).json({

        success: false,

        message:
          "Story generation failed ❌"

      });

    }

  }

);

module.exports = router;