import React from "react";
import { Link } from "react-router-dom";

function Navbar({ containerStyle }) {
  return (
    <nav
      className="navbar navbar-expand-lg  border-bottom sticky-top"
      style={{ backgroundColor: "#FFF", width: "100%" }}
    >
      <div className="container p-2" style={containerStyle}>
        <Link className="navbar-brand" to="/">
          <img src="media/logo.svg" style={{ width: "25%" }} alt="logo" />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" ></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent"  >
          <ul className="navbar-nav  mb-2 mb-lg-0">
            <li className="nav-item" >
              <Link className="nav-link active" aria-current="page" to="/signup" style={{ color: "#000000" }}>
                Signup
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/about"   style={{ color: "#000000" }}>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/Products"   style={{ color: "#000000" }}>
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/pricing"   style={{ color: "#000000" }}>
                Pricing
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/support"   style={{ color: "#000000" }}>
                Support
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
