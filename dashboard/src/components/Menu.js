import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API, { FRONTEND_URL } from "../config";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const profileRef = useRef(null);

  // Fetch logged-in user details
  useEffect(() => {
    axios
      .get(`${API}/me`, {
        withCredentials: true,
      })
      .then((res) => {
        setUser(res.data.user);
      })
      .catch((err) => {
        console.log("User Details Error:", err);
      });
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Menu navigation
  const handleMenuClick = (index) => {
    setSelectedMenu(index);
    setIsProfileDropdownOpen(false);
  };

  // Profile dropdown
  const handleProfileClick = () => {
    setIsProfileDropdownOpen((prev) => !prev);
  };

  // Generate user initials
  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  // Logout API
  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);

      await axios.post(
        `${API}/logout`,
        {},
        {
          withCredentials: true,
        },
      );

      window.location.href = `${FRONTEND_URL}/login`;
    } catch (error) {
      console.log("Logout Error:", error);
      alert("Logout failed. Please try again.");
      setIsLoggingOut(false);
    }
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo (1).png" style={{ width: "50px" }} alt="Logo" />

      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>

          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleMenuClick(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>

          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>

          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleMenuClick(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>

          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
              onClick={() => handleMenuClick(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>

          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleMenuClick(6)}
            >
              <p className={selectedMenu === 6 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>

        <hr />

        {/* PROFILE SECTION */}

        <div ref={profileRef} style={{ position: "relative" }}>
          <div
            className="profile"
            onClick={handleProfileClick}
            style={{ cursor: "pointer" }}
          >
            <div
              className="avatar"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "500",
              }}
            >
              {getInitials(user?.fullName)}
            </div>

            <p className="username">{user ? user.fullName : "Loading..."}</p>
          </div>

          {/* PROFILE DROPDOWN */}

          {isProfileDropdownOpen && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 12px)",
                right: "0",
                width: "320px",
                backgroundColor: "#fff",
                border: "1px solid #e5e5e5",
                borderRadius: "10px",
                boxShadow: "0 5px 25px rgba(0,0,0,0.12)",
                padding: "20px",
                zIndex: 9999,
                boxSizing: "border-box",
              }}
            >
              <div style={{ marginBottom: "16px" }}>
                <h5
                  style={{
                    margin: "0 0 6px",
                    fontSize: "17px",
                    fontWeight: "600",
                    color: "#333",
                  }}
                >
                  {user?.fullName || "User"}
                </h5>

                <p
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    color: "#888",
                    wordBreak: "break-word",
                  }}
                >
                  {user?.email || "Email unavailable"}
                </p>
              </div>

              <div
                style={{
                  height: "1px",
                  backgroundColor: "#eee",
                  margin: "15px 0",
                }}
              />

              <div style={{ marginBottom: "16px" }}>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#999",
                    margin: "0 0 6px",
                    fontWeight: "500",
                  }}
                >
                  USER ID
                </p>

                <p
                  style={{
                    fontSize: "12px",
                    color: "#444",
                    margin: 0,
                    wordBreak: "break-all",
                    lineHeight: "1.5",
                  }}
                >
                  {user?.id || "Unavailable"}
                </p>
              </div>

              <div
                style={{
                  height: "1px",
                  backgroundColor: "#eee",
                  margin: "15px 0",
                }}
              />

              <button
                onClick={() => {
                  setShowLogoutConfirm(true);
                  setIsProfileDropdownOpen(false);
                }}
                style={{
                  width: "100%",
                  border: "none",
                  background: "transparent",
                  color: "#e53935",
                  padding: "8px 0",
                  textAlign: "left",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
              >
                ↪ Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CUSTOM LOGOUT CONFIRMATION MODAL */}

      {showLogoutConfirm && (
        <div
          onClick={() => {
            if (!isLoggingOut) {
              setShowLogoutConfirm(false);
            }
          }}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10000,
            padding: "15px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "400px",
              backgroundColor: "#fff",
              borderRadius: "12px",
              padding: "25px",
              boxShadow: "0 10px 35px rgba(0,0,0,0.2)",
              boxSizing: "border-box",
            }}
          >
            <h3
              style={{
                margin: "0 0 12px",
                fontSize: "20px",
                color: "#333",
              }}
            >
              Confirm Logout
            </h3>

            <p
              style={{
                fontSize: "14px",
                color: "#777",
                lineHeight: "1.6",
                marginBottom: "25px",
              }}
            >
              Are you sure you want to logout from your account?
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
              <button
                onClick={() => setShowLogoutConfirm(false)}
                disabled={isLoggingOut}
                style={{
                  padding: "9px 18px",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  backgroundColor: "#fff",
                  color: "#555",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                style={{
                  padding: "9px 18px",
                  border: "none",
                  borderRadius: "6px",
                  backgroundColor: "#e53935",
                  color: "#fff",
                  cursor: isLoggingOut ? "not-allowed" : "pointer",
                  opacity: isLoggingOut ? 0.7 : 1,
                }}
              >
                {isLoggingOut ? "Logging out..." : "Yes, Logout"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
