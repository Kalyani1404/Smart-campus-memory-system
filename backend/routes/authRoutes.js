const express = require("express");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const router = express.Router();

const User = require("../models/User");


// =====================================
// ✅ ALLOWED STUDENTS
// =====================================

const allowedStudents = [

  {
    rollNo: "54",
    name: "KHARADE MANASI SUBHASH",
    prn: "2025064949"
  },

  {
    rollNo: "05",
    name: "KALKUTAGI SAKSHI MAHESH",
    prn: "2025031461"
  },

  {
    rollNo: "29",
    name: "DEVKAR SAYALI RAMCHANDRA",
    prn: "2025059706"
  },

  {
    rollNo: "04",
    name: "DALVI KALYANI NITIN",
    prn: "2025031456"
  },

  {
    rollNo: "02",
    name: "MALI MAYURI SANJEEV",
    prn: "2025031465"
  },

  {
    rollNo: "03",
    name: "CHANDOLE VEENA SANJAY",
    prn: "2025031454"
  },

  {
    rollNo: "27",
    name: "DHAVALE SHRUTI UDAY",
    prn: "2025059707"
  }

];


// =====================================
// ✅ ALLOWED ADMINS
// =====================================

const allowedAdmins = [

  {
    name: "SHIVAPPA TELI",
    adminId: "589678",
    department: "MCA"
  },

  {
    name: "RASHMI TORO",
    adminId: "679009",
    department: "MCA"
  },

  {
    name: "MALLIKARJUN MATHAD",
    adminId: "468994",
    department: "BCA"
  }

];


// =====================================
// ✅ REGISTER
// =====================================

router.post("/register", async (req, res) => {

  try {

    let {

      role,
      name,
      email,
      password,
      rollNo,
      prn,
      className,
      adminId,
      department

    } = req.body;

    // =====================================
    // ✅ CLEAN VALUES
    // =====================================

    name = name?.trim().toUpperCase();

    email = email?.trim().toLowerCase();

    rollNo = rollNo?.trim();

    prn = prn?.trim();

    adminId = adminId?.trim();

    department = department?.trim().toUpperCase();

    // =====================================
    // ✅ STUDENT VERIFICATION
    // =====================================

    if (role === "student") {

      const validStudent = allowedStudents.find(

        (student) =>

          student.rollNo === rollNo &&

          student.prn === prn &&

          student.name === name

      );

      if (!validStudent) {

        return res.status(401).json({

          message:
            "❌ You are not an approved student of this college"

        });

      }

    }

    // =====================================
    // ✅ ADMIN VERIFICATION
    // =====================================

    if (role === "admin") {

      const validAdmin = allowedAdmins.find(

        (admin) =>

          admin.adminId === adminId &&

          admin.department === department &&

          admin.name === name

      );

      if (!validAdmin) {

        return res.status(401).json({

          message:
            "❌ You are not an approved admin of this college"

        });

      }

    }

    // =====================================
    // ✅ EMAIL CHECK
    // =====================================

    const existingUser = await User.findOne({

      email

    });

    if (existingUser) {

      return res.status(400).json({

        message:
          "User already registered ❌"

      });

    }

    // =====================================
    // ✅ HASH PASSWORD
    // =====================================

    const hashedPassword =
      await bcrypt.hash(password, 10);

    // =====================================
    // ✅ SAVE USER
    // =====================================

    const newUser = new User({

      role,
      name,
      email,
      password: hashedPassword,
      rollNo,
      prn,
      className,
      adminId,
      department

    });

    await newUser.save();

    res.status(201).json({

      message:
        "Registration Successful ✅"

    });

  }

  catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        "Server Error ❌"

    });

  }

});


// =====================================
// ✅ LOGIN
// =====================================

router.post("/login", async (req, res) => {

  try {

    let {

      email,
      password

    } = req.body;

    email = email.trim().toLowerCase();

    const user = await User.findOne({

      email

    });

    if (!user) {

      return res.status(404).json({

        message:
          "User not found ❌"

      });

    }

    const isMatch =
      await bcrypt.compare(

        password,
        user.password

      );

    if (!isMatch) {

      return res.status(400).json({

        message:
          "Wrong password ❌"

      });

    }

    const token = jwt.sign(

      {
        id: user._id
      },

      "smartcampuskey",

      {
        expiresIn: "7d"
      }

    );

    res.status(200).json({

      message:
        "Login Successful ✅",

      token,

      role: user.role,

      user

    });

  }

  catch (err) {

    console.log(err);

    res.status(500).json({

      message:
        "Login Failed ❌"

    });

  }

});

module.exports = router;