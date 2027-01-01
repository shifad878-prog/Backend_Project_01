import React from 'react';
import axios from 'axios';
import './Signup.css';

const Signup = () => {
  return (
    <div className="signup-page">

      <div className="signup-container">

        {/* Left Side */}
        <div className="signup-left">

          <div className="store-logo">
            <span className="cart-icon">🛒</span>
            <h2>Store<span>Database</span></h2>
          </div>

          <div className="left-content">
            <h1>
              Join Our
              <span> Store Family!</span>
            </h1>

            <h3>Shop Smarter. Live Better.</h3>

            <div className="shopping-image">
              🛍️
            </div>

            <p>
              Manage your shopping experience with us.
              Create your account and explore everything
              in one place.
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="signup-right">

          <div className="user-icon">
            <i className="bi bi-person-plus-fill"></i>
          </div>

          <h2>Create Account</h2>
          <p className="subtitle">
            It's quick and easy!
          </p>

          <form>

            <div className="input-group-custom">
              <i className="bi bi-person-fill"></i>
              <input
                type="text"
                placeholder="Full Name"
                required
              />
            </div>

            <div className="input-group-custom">
              <i className="bi bi-envelope-fill"></i>
              <input
                type="email"
                placeholder="Email Address"
                required
              />
            </div>

            <div className="input-group-custom">
              <i className="bi bi-lock-fill"></i>
              <input
                type="password"
                placeholder="Password"
                required
              />
            </div>

            <div className="input-group-custom">
              <i className="bi bi-lock-fill"></i>
              <input
                type="password"
                placeholder="Confirm Password"
                required
              />
            </div>

            <button type="submit" className="signup-btn">
              <i className="bi bi-person-plus-fill"></i>
              Sign Up
            </button>

          </form>

          <div className="or-text">
            <span></span>
            or continue with
            <span></span>
          </div>

          <div className="social-buttons">
            <button type="button">
              <i className="bi bi-google"></i>
              Google
            </button>

            <button type="button">
              <i className="bi bi-facebook"></i>
              Facebook
            </button>
          </div>

          <p className="login-text">
            Already have an account?
            <a href="/login"> Login</a>
          </p>

        </div>

      </div>

    </div>
  );
};

export default Signup;
