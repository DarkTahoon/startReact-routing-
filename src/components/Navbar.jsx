import React from "react";
import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";
import About from "./About";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-kohly">
        <div className="container d-flex justify-content-center">
          <Link className="navbar-brand bigger text-white me-auto" to="/">
            Start React
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarNav"
          >
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink
                  className="nav-link ms-5 m-4 p-3 mbig text-white"
                  aria-current="page"
                  to="/Portofolio"
                >
                  Portofolio
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link ms-5 m-4 p-3 mbig text-white"
                  to="/About"
                >
                  About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link ms-5 m-4 p-3 mbig text-white" to="/Contact">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
