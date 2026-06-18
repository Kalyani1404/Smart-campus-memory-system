const Student = require("../models/Student");


// ✅ ADD STUDENT
exports.addStudent = async (req, res) => {

  try {

    const student = await Student.create(req.body);

    res.json({
      msg: "Student Added",
      student
    });

  } catch (err) {

    res.status(500).json({
      msg: err.message
    });

  }
};


// ✅ GET ALL STUDENTS
exports.getStudents = async (req, res) => {

  try {

    const students = await Student.find();

    res.json(students);

  } catch (err) {

    res.status(500).json({
      msg: err.message
    });

  }
};