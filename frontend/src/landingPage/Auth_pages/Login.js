import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { API_URL, DASHBOARD_URL } from "../../config";

function Login() {
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Reset form whenever Login page opens
  useEffect(() => {
    setFormData({
      email: "",
      password: "",
    });

    setShowPassword(false);
    setMessage("");
    setMessageType("");

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.key]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // LOGIN API
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      setMessage("Login successful! Opening Dashboard...");
      setMessageType("success");

      // Open separate Dashboard application
      setTimeout(() => {
        window.location.href = DASHBOARD_URL;
      }, 1000);
    } catch (error) {
      setMessage(error.message || "Something went wrong. Please try again.");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="container-fluid d-flex align-items-center justify-content-center"
      style={{
        minHeight: "75vh",
        backgroundColor: "#fff",
        padding: "50px 15px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "35px",
          border: "1px solid #e5e5e5",
          borderRadius: "5px",
        }}
      >
        <div className="text-center mb-4">
          <h2
            style={{
              fontSize: "28px",
              fontWeight: "500",
              color: "#424242",
            }}
          >
            Welcome back!
          </h2>

          <p style={{ color: "#858585", marginTop: "10px" }}>
            Login to your Zerodha account
          </p>
        </div>

        <form onSubmit={handleSubmit} autoComplete="off">
          {/* EMAIL */}

          <div className="mb-4">
            <label className="form-label">Email Address</label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="off"
              required
              style={{ height: "48px" }}
            />
          </div>

          {/* PASSWORD */}

          <div className="mb-3">
            <label className="form-label">Password</label>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
                style={{ height: "48px" }}
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* FORGOT PASSWORD */}

          <div className="text-end mb-4">
            <Link
              to="/forgot-password"
              style={{
                color: "#387ed1",
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              Forgot Password?
            </Link>
          </div>

          {/* MESSAGE */}

          {message && (
            <div
              className={`alert ${
                messageType === "success" ? "alert-success" : "alert-danger"
              }`}
              role="alert"
            >
              {message}
            </div>
          )}

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isLoading}
            style={{
              height: "50px",
              backgroundColor: "#387ed1",
              border: "none",
              fontSize: "17px",
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <hr className="my-4" />

        <p className="text-center mb-0" style={{ color: "#858585" }}>
          Don't have an account?{" "}
          <Link
            to="/signup"
            style={{
              color: "#387ed1",
              textDecoration: "none",
            }}
          >
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
