// src/pages/Login.js

import React, {
  useState,
  useEffect
} from "react";

import "../styles/login.css";

import {
  motion
} from "framer-motion";

import {
  useNavigate
} from "react-router-dom";

import axios from "axios";

const Login = () => {

  const navigate = useNavigate();

  // ===============================
  // ✅ FORM DATA
  // ===============================
  const [data, setData] =
    useState({

      email: "",

      password: "",

      role: "student"

    });

  // ===============================
  // ✅ AUTO LOGIN REDIRECT
  // ===============================
  useEffect(() => {

    const role =
      localStorage.getItem("role");

    if (role === "admin") {

      navigate("/admin");

    }

    else if (role === "student") {

      navigate("/student");

    }

  }, [navigate]);

  // ===============================
  // ✅ HANDLE INPUT
  // ===============================
  const handleChange = (e) => {

    setData({

      ...data,

      [e.target.name]:
        e.target.value

    });

  };

  // ===============================
  // ✅ LOGIN FUNCTION
  // ===============================
  const handleLogin = async () => {

    // VALIDATION
    if (
      !data.email ||
      !data.password
    ) {

      alert(
        "Please enter email and password"
      );

      return;

    }

    try {

      // ==========================
      // ✅ API CALL
      // ==========================
      const res =
        await axios.post(

          "http://localhost:5000/api/auth/login",

          {

            email: data.email,

            password: data.password

          }

        );

      console.log(res.data);

      // ==========================
      // ✅ SAVE TOKEN
      // ==========================
      localStorage.setItem(

        "token",

        res.data.token
      );

      // ==========================
      // ✅ SAVE ROLE
      // ==========================
      localStorage.setItem(

        "role",

        res.data.role
      );

      // ==========================
      // ✅ SAVE USER INFO
      // ==========================
      localStorage.setItem(

        "userName",

        res.data.user.name
      );

      localStorage.setItem(

        "userEmail",

        res.data.user.email
      );

      localStorage.setItem(

        "userRole",

        res.data.user.role
      );

      // ==========================
      // ✅ SUCCESS MESSAGE
      // ==========================
      alert(
        res.data.message
      );

      // ==========================
      // ✅ ROLE BASED REDIRECT
      // ==========================
      if (
        res.data.role === "admin"
      ) {

        navigate("/admin");

      }

      else {

        navigate("/student");

      }

    }

    catch (err) {

      console.log(err);

      alert(

        err.response?.data
          ?.message ||

        "Login Failed ❌"

      );

    }

  };

  // ===============================
  // ✅ UI
  // ===============================
  return (

    <div className="login-page">

      <motion.div

        className="login-card"

        initial={{

          opacity: 0,

          scale: 0.85

        }}

        animate={{

          opacity: 1,

          scale: 1

        }}

        transition={{

          duration: 0.5

        }}
      >

        {/* TITLE */}
        <h2>

          🔐 Smart Campus Login

        </h2>

        <p>

          Access your dashboard

        </p>

        {/* EMAIL */}
        <input

          type="email"

          name="email"

          placeholder="Email"

          value={data.email}

          onChange={handleChange}

          required
        />

        {/* PASSWORD */}
        <input

          type="password"

          name="password"

          placeholder="Password"

          value={data.password}

          onChange={handleChange}

          required
        />

        {/* BUTTON */}
        <button
          onClick={handleLogin}
        >

          🚀 Login

        </button>

      </motion.div>

    </div>

  );

};

export default Login;