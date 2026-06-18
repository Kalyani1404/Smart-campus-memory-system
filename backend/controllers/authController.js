const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ✅ REGISTER
const register = async (req, res) => {

  try {

    const {
      fullname,
      email,
      password,
      role,
      rollNo,
      prn,
      className
    } = req.body;

    // CHECK EXISTING USER
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        msg: "User already exists"
      });
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // CREATE USER
    const user = await User.create({
      fullname,
      email,
      password: hashedPassword,
      role,
      rollNo,
      prn,
      className
    });

    res.json({
      msg: "Registered Successfully",
      user
    });

  } catch (err) {

    res.status(500).json({
      msg: err.message
    });

  }
};


// ✅ LOGIN
const login = async (req, res) => {

  try {

    const { email, password } = req.body;

    // FIND USER
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        msg: "User not found"
      });
    }

    // CHECK PASSWORD
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        msg: "Invalid Password"
      });
    }

    // TOKEN
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    res.json({
      token,
      user
    });

  } catch (err) {

    res.status(500).json({
      msg: err.message
    });

  }
};


// ✅ EXPORT
module.exports = {
  register,
  login
};