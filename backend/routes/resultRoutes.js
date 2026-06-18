const express = require("express");

const router = express.Router();

const Result =
  require("../models/Result");

const fs = require("fs");

const path = require("path");

const pdfParse =
  require("pdf-parse");

// ====================================
// CREATE UPLOADS FOLDER
// ====================================

const uploadPath =
  path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadPath)) {

  fs.mkdirSync(uploadPath);

}

// ====================================
// UPLOAD RESULT
// ====================================

router.post(
  "/upload",
  async (req, res) => {

    try {

      const {

        studentName,

        studentEmail,

        percentage,

        pdf

      } = req.body;

      // ====================================
      // VALIDATION
      // ====================================

      if (
        !studentName ||
        !studentEmail ||
        !percentage ||
        !pdf
      ) {

        return res.status(400).json({

          success: false,

          message:
            "All fields required"

        });

      }

      // ====================================
      // PDF SAVE
      // ====================================

      const matches =
        pdf.match(
          /^data:application\/pdf;base64,(.+)$/
        );

      if (!matches) {

        return res.status(400).json({

          success: false,

          message:
            "Invalid PDF"

        });

      }

      const pdfBuffer =
        Buffer.from(
          matches[1],
          "base64"
        );

      const fileName =
        Date.now() + ".pdf";

      const filePath =
        path.join(
          uploadPath,
          fileName
        );

      fs.writeFileSync(
        filePath,
        pdfBuffer
      );

      const fileUrl =
        `http://localhost:5000/uploads/${fileName}`;

      // ====================================
      // PDF READ
      // ====================================

      await pdfParse(pdfBuffer);

      // ====================================
      // RESULT ANALYSIS
      // ====================================

      const per =
        Number(percentage);

      let resultStatus =
        "FAIL";

      if (per >= 35) {

        resultStatus =
          "PASS";

      }

      // ====================================
      // STARS
      // ====================================

      let stars = "⭐";

      if (per >= 50 && per < 60) {

        stars = "⭐⭐";

      }

      else if (per >= 60 && per < 70) {

        stars = "⭐⭐⭐";

      }

      else if (per >= 70 && per < 85) {

        stars = "⭐⭐⭐⭐";

      }

      else if (per >= 85) {

        stars = "⭐⭐⭐⭐⭐";

      }

      // ====================================
      // SAVE DATABASE
      // ====================================

      const newResult =
        new Result({

          studentName,

          studentEmail,

          pdf: fileUrl,

          percentage: per,

          resultStatus,

          stars

        });

      await newResult.save();

      res.status(201).json({

        success: true,

        message:
          "Result Uploaded Successfully"

      });

    }

    catch (err) {

      console.log(err);

      res.status(500).json({

        success: false,

        message:
          err.message

      });

    }

  }
);

// ====================================
// GET RESULTS
// ====================================

router.get(
  "/",
  async (req, res) => {

    try {

      const results =
        await Result.find()

        .sort({
          percentage: -1
        });

      res.json(results);

    }

    catch (err) {

      res.status(500).json({

        success: false,

        message:
          err.message

      });

    }

  }
);

module.exports = router;