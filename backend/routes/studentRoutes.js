const express = require("express");

const router = express.Router();

const studentController = require("../controllers/studentController");


// ✅ ADD STUDENT
router.post("/add", studentController.addStudent);


// ✅ GET ALL STUDENTS
router.get("/", studentController.getStudents);


module.exports = router;