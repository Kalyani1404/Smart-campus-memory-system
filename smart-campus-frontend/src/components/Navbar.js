import React from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import "../styles/navbar.css";

const Navbar = () => {

  const navigate = useNavigate();

  const role =
    localStorage.getItem("role");

  // ✅ PROFILE
  const handleProfile = () => {

    if (role === "admin") {

      navigate("/admin");

    }

    else if (role === "student") {

      navigate("/student");

    }

    else {

      navigate("/login");

    }

  };

  // ✅ LOGOUT
  const handleLogout = () => {

    localStorage.clear();

    navigate("/");

    window.location.reload();

  };

  return (

    <div className="navbar">

      {/* LOGO */}
      <h2 className="logo">

        🎓 Smart Campus

      </h2>

      {/* RIGHT */}
      <div className="nav-links">

        {/* HOME */}
        <Link to="/">
          Home
        </Link>

        {/* LOGIN USER */}
        {role ? (

          <>

            {/* PROFILE */}
            <button

              className="profile-btn"

              onClick={handleProfile}
            >

              Profile

            </button>

            {/* LOGOUT */}
            <button

              className="logout-btn"

              onClick={handleLogout}
            >

              Logout

            </button>

          </>

        ) : (

          <>

            {/* LOGIN */}
            <Link to="/login">

              Login

            </Link>

            {/* REGISTER */}
            <Link to="/register">

              Register

            </Link>

          </>

        )}

      </div>

    </div>

  );

};

export default Navbar;