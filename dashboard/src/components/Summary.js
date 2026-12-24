import React, { useState, useEffect } from "react";
import axios from "axios";

const Summary = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Fetch logged-in user details
    axios
      .get("http://localhost:3002/me", {
        withCredentials: true,
      })
      .then((res) => {
        setUser(res.data.user);
      })
      .catch((err) => {
        console.log("User Authentication Error:", err);
      });

    // Fetch holdings
    axios
      .get("http://localhost:3002/allHoldings")
      .then((res) => {
        setAllHoldings(res.data);
      })
      .catch((err) => {
        console.log("Holdings Error:", err);
      });
  }, []);

  return (
    <div
      style={{
        padding: "25px 30px",
        width: "100%",
        boxSizing: "border-box",
        backgroundColor: "#fff",
      }}
    >
      <div className="username" style={{ marginBottom: "25px" }}>
        <h6
          style={{
            fontSize: "18px",
            fontWeight: "400",
            color: "#444",
            marginBottom: "18px",
          }}
        >
          Hi, {user ? user.fullName : "User"}!
        </h6>

        <hr className="divider" style={{ borderColor: "#eee", opacity: 1 }} />
      </div>

      <div className="section" style={{ marginBottom: "25px" }}>
        <span>
          <p
            style={{
              fontSize: "16px",
              fontWeight: "500",
              color: "#387ed1",
              marginBottom: "18px",
            }}
          >
            Equity
          </p>
        </span>

        <div
          className="data"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "35px",
            padding: "5px 0 22px",
          }}
        >
          <div className="first" style={{ minWidth: "150px" }}>
            <h3
              style={{
                fontSize: "28px",
                fontWeight: "400",
                color: "#444",
                marginBottom: "5px",
              }}
            >
              3.74k
            </h3>

            <p style={{ fontSize: "13px", color: "#999", margin: 0 }}>
              Margin available
            </p>
          </div>

          <div style={{ height: "55px", borderLeft: "1px solid #eee" }} />

          <div
            className="second"
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
              Margins used{" "}
              <span style={{ color: "#444", marginLeft: "35px" }}>0</span>
            </p>

            <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
              Opening balance{" "}
              <span style={{ color: "#444", marginLeft: "20px" }}>3.74k</span>
            </p>
          </div>
        </div>

        <hr className="divider" style={{ borderColor: "#eee", opacity: 1 }} />
      </div>

      <div className="section" style={{ marginBottom: "25px" }}>
        <span>
          <p
            style={{
              fontSize: "16px",
              fontWeight: "500",
              color: "#387ed1",
              marginBottom: "18px",
            }}
          >
            Holdings ({allHoldings.length})
          </p>
        </span>

        <div
          className="data"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "35px",
            padding: "5px 0 22px",
          }}
        >
          <div className="first" style={{ minWidth: "150px" }}>
            <h3
              className="profit"
              style={{
                fontSize: "28px",
                fontWeight: "400",
                color: "#4caf50",
                marginBottom: "5px",
              }}
            >
              1.55k <small style={{ fontSize: "13px" }}>+5.20%</small>
            </h3>

            <p style={{ fontSize: "13px", color: "#999", margin: 0 }}>P&L</p>
          </div>

          <div style={{ height: "55px", borderLeft: "1px solid #eee" }} />

          <div
            className="second"
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
              Current Value{" "}
              <span style={{ color: "#444", marginLeft: "20px" }}>31.43k</span>
            </p>

            <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
              Investment{" "}
              <span style={{ color: "#444", marginLeft: "35px" }}>29.88k</span>
            </p>
          </div>
        </div>

        <hr className="divider" style={{ borderColor: "#eee", opacity: 1 }} />
      </div>
    </div>
  );
};

export default Summary;
