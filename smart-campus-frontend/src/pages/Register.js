import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import "../styles/dashboard.css";

const Register = () => {

  const navigate = useNavigate();

  const [data, setData] = useState({

    role: "student",

    name: "",

    email: "",

    password: "",

    rollNo: "",

    prn: "",

    className: "",

    adminId: "",

    department: ""

  });

  const handleChange = (e) => {

    setData({

      ...data,

      [e.target.name]:
        e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(

        "http://localhost:5000/api/auth/register",

        data

      );

      alert(res.data.message);

      navigate("/login");

    }

    catch (err) {

      alert(

        err.response?.data?.message ||

        "Registration Failed ❌"

      );

    }

  };

  return (

    <div className="form-container">

      <h2>
        📝 Smart Campus Register
      </h2>

      <form onSubmit={handleSubmit}>

        <select

          name="role"

          value={data.role}

          onChange={handleChange}
        >

          <option value="student">

            🎓 Student

          </option>

          <option value="admin">

            🧑‍🏫 Admin

          </option>

        </select>

        {/* STUDENT */}
        {data.role === "student" && (

          <>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={data.name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="rollNo"
              placeholder="Roll Number"
              value={data.rollNo}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="prn"
              placeholder="PRN Number"
              value={data.prn}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="className"
              placeholder="Class (MCA)"
              value={data.className}
              onChange={handleChange}
              required
            />

          </>

        )}

        {/* ADMIN */}
        {data.role === "admin" && (

          <>

            <input
              type="text"
              name="name"
              placeholder="Admin Name"
              value={data.name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="adminId"
              placeholder="Admin ID"
              value={data.adminId}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={data.department}
              onChange={handleChange}
              required
            />

          </>

        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={data.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={data.password}
          onChange={handleChange}
          required
        />

        <button type="submit">

          🚀 Register

        </button>

      </form>

    </div>

  );

};

export default Register;