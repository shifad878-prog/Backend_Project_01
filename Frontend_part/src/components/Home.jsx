import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">

      

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            {/* Left Content */}
            <div className="col-lg-6 hero-content">

              <span className="welcome-text">
                Welcome to DataHub ✨
              </span>

              <h1>
                Store Your Data
                <span> Securely</span>
              </h1>

              <p>
                Create an account, save your data and
                access it anytime, from anywhere.
              </p>

              <div className="hero-buttons">
                <Link to="/signup" className="btn signup-btn">
                  Sign Up <i className="bi bi-arrow-right"></i>
                </Link>

                <Link to="/login" className="btn login-btn">
                  Login
                </Link>
              </div>

            </div>

            {/* Right Illustration */}
            <div className="col-lg-6 text-center hero-image">
              <div className="database-illustration">
                <i className="bi bi-cloud-arrow-up cloud-icon"></i>
                <i className="bi bi-database-fill database-icon"></i>
                <i className="bi bi-shield-lock-fill shield-icon"></i>
                <i className="bi bi-laptop laptop-icon"></i>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="about">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-4 feature">
              <i className="bi bi-shield-check"></i>
              <h5>High Security</h5>
            </div>

            <div className="col-md-4 feature">
              <i className="bi bi-lightning-charge-fill"></i>
              <h5>Fast Access</h5>
            </div>

            <div className="col-md-4 feature">
              <i className="bi bi-cloud-check"></i>
              <h5>Cloud Storage</h5>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
