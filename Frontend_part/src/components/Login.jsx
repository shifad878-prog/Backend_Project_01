import React from 'react';
import './Login.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Login = () => {
  return (
    <div className="login-page">

      <div className="login-container">

        {/* Left Side */}
        <div className="login-left">

          <div className="store-logo">
            <i className="bi bi-cart-fill"></i>
            <h2>Store<span>Database</span></h2>
          </div>

          <div className="login-left-content">

            <h1>
              Welcome
              <span>Back!</span>
            </h1>

            <h3>Shop Smarter. Live Better.</h3>

            <div className="login-shopping-icon">
              <i className="bi bi-bag-check-fill"></i>
            </div>

            <p>
              Welcome back to StoreDatabase!
              Login to your account and manage
              your shopping experience easily.
            </p>

          </div>

        </div>

        {/* Right Side */}
        <div className="login-right">

          <div className="login-user-icon">
            <i className="bi bi-person-circle"></i>
          </div>

          <h2>Welcome Back</h2>

          <p className="login-subtitle">
            Login to your account
          </p>

          <form>

            {/* Email */}
            <div className="login-input-group">
              <i className="bi bi-envelope-fill"></i>

              <input
                type="email"
                placeholder="Email Address"
                required
              />
            </div>

            {/* Password */}
            <div className="login-input-group">
              <i className="bi bi-lock-fill"></i>

              <input
                type="password"
                placeholder="Password"
                required
              />
            </div>

            {/* Remember Me */}
            <div className="login-options">

              <label>
                <input type="checkbox" />
                Remember Me
              </label>

              <a href="/forgot-password">
                Forgot Password?
              </a>

            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="login-btn"
            >
              <i className="bi bi-box-arrow-in-right"></i>
              Login
            </button>

          </form>

          {/* Divider */}
          <div className="login-divider">
            <span></span>
            or continue with
            <span></span>
          </div>

          {/* Social Login */}
          <div className="login-social-buttons">

            <button type="button">
              <i className="bi bi-google"></i>
              Google
            </button>

            <button type="button">
              <i className="bi bi-facebook"></i>
              Facebook
            </button>

          </div>

          {/* Signup Link */}
          <p className="create-account">
            Don't have an account?
            <a href="/signup"> Sign Up</a>
          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;
