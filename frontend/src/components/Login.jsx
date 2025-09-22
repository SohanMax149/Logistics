import React, { useState } from "react";
import { loginStyles } from "../assets/dummyStyles";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill all fields");
      return;
    }

    try {
      // Use relative path now that Vite proxy is set
      const { data } = await axios.post("/api/users/login", formData);

      // Save JWT to localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("userRole", data.role);
      localStorage.setItem("userId", data.user._id);

      // Redirect based on role
      const role = data.role?.toLowerCase();

        if (role === "admin") {
            // Redirect admin to the users or bookings management page
            navigate("/bookings"); // or "/bookings" if admin manages bookings
        } else if (role === "driver") {
            // Redirect driver to their bookings page
            navigate("/drivers"); // driver sees their assigned bookings
        } else {
            // Regular user
            navigate("/bookings"); // user sees their own bookings
        }
    } 
    catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className={loginStyles.page}>
      <Link to="/" className={loginStyles.backLink}>
        ← Back to Home
      </Link>

      <div className={loginStyles.loginCard}>
        <div className={loginStyles.logoContainer}>
          <div className={loginStyles.logoOuter}>
            <div className={loginStyles.logoInner}>
              <FaUser className={loginStyles.logoIcon} />
            </div>
          </div>
        </div>

        <h2 className={loginStyles.title}>Welcome Back</h2>

        <form className={loginStyles.form} onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div className={loginStyles.inputContainer}>
            <FaUser className={loginStyles.inputIcon} />
            <input
              className={loginStyles.input}
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>

          {/* Password */}
          <div className={loginStyles.inputContainer} style={{ position: "relative" }}>
            <FaLock className={loginStyles.inputIcon} />
            <input
              className={loginStyles.passwordInput}
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              className={loginStyles.toggleButton}
              onClick={() => setShowPassword((show) => !show)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              tabIndex={-1}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {error && <p className={loginStyles.error}>{error}</p>}

          <button type="submit" className={loginStyles.submitButton}>
            Log In
          </button>
        </form>

        <p className={loginStyles.signupText}>
          Don't have an account?{" "}
          <Link to="/signup" className={loginStyles.signupLink}>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;