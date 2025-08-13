// frontend/src/pages/Login.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header"; // ✅ Import Header
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [alreadyLoggedIn, setAlreadyLoggedIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setAlreadyLoggedIn(true);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage("");

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        setSuccessMessage("✅ Login successful! Redirecting...");

        setTimeout(() => {
          if (data.user && data.user.role === "admin") {
            navigate("/AdminPanel");
          } else {
            navigate("/dashboard");
          }
        }, 2000);
      } else {
        alert(data.message || data.error || "Login failed");
      }
    } catch (err) {
      alert("Server error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <>
      <Header /> {/* ✅ Render Header here */}
      <div className="login-container">
        <div className="login-box">
          {alreadyLoggedIn ? (
            <>
              <h2 className="login-heading">You are already logged in ✅</h2>
              <p>If you want to log in as a different user, please log out first.</p>
              <button className="login-button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <h2 className="login-heading">Login</h2>

              {successMessage && (
                <div className="success-box">{successMessage}</div>
              )}

              <form onSubmit={handleLogin}>
                <input
                  type="email"
                  placeholder="Email"
                  className="login-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    className="login-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <span
                    className="password-toggle-icon"
                    onClick={() => setShowPassword((prev) => !prev)}
                    role="button"
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </span>
                </div>

                <button
                  type="submit"
                  className={`login-button ${isSubmitting ? "clicked" : ""}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Logging in..." : "Login"}
                </button>
              </form>

              <div className="login-links">
                <a href="#">Forgot Password?</a>
                <span> | </span>
                <Link to="/register">Create Account</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Login;
