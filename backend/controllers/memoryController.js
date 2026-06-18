const Memory = require("../models/Memory");

exports.uploadMemory = async (req, res) => {

  try {

    const { title, description, category } = req.body;

    const memory = await Memory.create({

      title,
      description,
      category,

      // ✅ FILE NAME SAVE
      image: req.file.filename,

      status: "Pending"

    });

    res.json(memory);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Upload Failed"
    });

  }
};