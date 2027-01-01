import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg custom-navbar">
            <div className="container">

                {/* Logo */}
                <NavLink className="navbar-brand logo" to="/">
                    <i className="bi bi-database-fill"></i>
                    Data<span>Hub</span>
                </NavLink>

                {/* Toggle Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navbar Links */}
                <div
                    className="collapse navbar-collapse"
                    id="navbarContent"
                >

                    <ul className="navbar-nav mx-auto">

                        <li className="nav-item">
                            <NavLink
                                className={({ isActive }) =>
                                    isActive ? "nav-link active" : "nav-link"
                                }
                                to="/"
                            >
                                Home
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#about">
                                About
                            </a>
                        </li>

                    </ul>

                    {/* Auth Buttons */}

                    <div className="d-flex gap-3">

                        <NavLink to="/login" className="btn login-btn">
                            Login
                        </NavLink>

                        <NavLink to="/signup" className="btn signup-btn">
                            Sign Up
                        </NavLink>

                    </div>


                </div>
            </div>
        </nav>
    );
};

export default Navbar;
