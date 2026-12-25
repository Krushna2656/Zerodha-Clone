import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API from "../config";

const Funds = () => {
  const [funds, setFunds] = useState({
    availableBalance: 0,
    openingBalance: 0,
    usedMargin: 0,
  });

  useEffect(() => {
    axios
      .get(`${API}/funds`)
      .then((res) => {
        console.log("Funds Data:", res.data);
        setFunds(res.data);
      })
      .catch((err) => {
        console.log("Funds Error:", err);
      });
  }, []);

  const formatAmount = (amount) => {
    return Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const rowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    padding: "13px 5px",
    borderBottom: "1px solid #eee",
  };

  const labelStyle = {
    margin: 0,
    color: "#666",
    fontSize: "13px",
  };

  const amountStyle = {
    margin: 0,
    color: "#444",
    fontSize: "13px",
    fontWeight: "500",
    textAlign: "right",
    whiteSpace: "nowrap",
  };

  const actionButtonStyle = {
    padding: "8px 17px",
    fontSize: "13px",
    borderRadius: "3px",
    textDecoration: "none",
    display: "inline-block",
  };

  return (
    <div
      style={{
        width: "100%",
        padding: "30px 35px",
        boxSizing: "border-box",
        background: "#fff",
        minHeight: "100%",
      }}
    >
      {/* Page Heading */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "25px",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "20px",
            fontWeight: "500",
            color: "#444",
          }}
        >
          Funds
        </h3>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <Link
            to="#"
            className="btn"
            style={{
              ...actionButtonStyle,
              background: "#387ed1",
              color: "#fff",
              border: "1px solid #387ed1",
            }}
          >
            Add funds
          </Link>

          <Link
            to="#"
            className="btn"
            style={{
              ...actionButtonStyle,
              background: "#fff",
              color: "#387ed1",
              border: "1px solid #387ed1",
            }}
          >
            Withdraw
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          borderTop: "1px solid #eee",
          borderBottom: "1px solid #eee",
          marginBottom: "30px",
        }}
      >
        <div style={{ padding: "20px 15px 20px 5px" }}>
          <p style={{ ...labelStyle, marginBottom: "10px" }}>
            Available margin
          </p>

          <h3
            style={{
              margin: 0,
              fontSize: "23px",
              fontWeight: "400",
              color: "#387ed1",
            }}
          >
            ₹ {formatAmount(funds.availableBalance)}
          </h3>
        </div>

        <div style={{ padding: "20px 15px", borderLeft: "1px solid #eee" }}>
          <p style={{ ...labelStyle, marginBottom: "10px" }}>Used margin</p>

          <h3
            style={{
              margin: 0,
              fontSize: "23px",
              fontWeight: "400",
              color: "#444",
            }}
          >
            ₹ {formatAmount(funds.usedMargin)}
          </h3>
        </div>

        <div style={{ padding: "20px 15px", borderLeft: "1px solid #eee" }}>
          <p style={{ ...labelStyle, marginBottom: "10px" }}>Opening balance</p>

          <h3
            style={{
              margin: 0,
              fontSize: "23px",
              fontWeight: "400",
              color: "#444",
            }}
          >
            ₹ {formatAmount(funds.openingBalance)}
          </h3>
        </div>
      </div>

      {/* Main Funds Section */}
      <div className="row" style={{ rowGap: "25px" }}>
        {/* Equity Table */}
        <div className="col-lg-8">
          <div
            style={{
              border: "1px solid #eee",
              padding: "20px 22px",
              background: "#fff",
            }}
          >
            <h5
              style={{
                margin: "0 0 15px",
                fontSize: "16px",
                fontWeight: "500",
                color: "#444",
              }}
            >
              Equity
            </h5>

            <div style={{ width: "100%", overflowX: "auto" }}>
              <div style={{ minWidth: "300px" }}>
                <div style={rowStyle}>
                  <p style={labelStyle}>Available cash</p>
                  <p style={{ ...amountStyle, color: "#29965b" }}>
                    ₹ {formatAmount(funds.availableBalance)}
                  </p>
                </div>

                <div style={rowStyle}>
                  <p style={labelStyle}>Used margin</p>
                  <p style={amountStyle}>₹ {formatAmount(funds.usedMargin)}</p>
                </div>

                <div style={rowStyle}>
                  <p style={labelStyle}>Opening balance</p>
                  <p style={amountStyle}>
                    ₹ {formatAmount(funds.openingBalance)}
                  </p>
                </div>

                <div
                  style={{
                    ...rowStyle,
                    borderBottom: "none",
                    paddingBottom: "5px",
                  }}
                >
                  <p style={{ ...labelStyle, fontWeight: "500" }}>
                    Total available balance
                  </p>
                  <p
                    style={{
                      ...amountStyle,
                      color: "#29965b",
                      fontWeight: "600",
                    }}
                  >
                    ₹ {formatAmount(funds.availableBalance)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Commodity Account */}
        <div className="col-lg-4">
          <div
            style={{
              border: "1px solid #eee",
              padding: "20px",
              minHeight: "100%",
              background: "#fff",
            }}
          >
            <h5
              style={{
                margin: "0 0 18px",
                fontSize: "16px",
                fontWeight: "500",
                color: "#444",
              }}
            >
              Commodity
            </h5>

            <p
              style={{
                color: "#888",
                fontSize: "13px",
                lineHeight: "1.7",
                marginBottom: "20px",
              }}
            >
              Your commodity trading account is not active yet.
            </p>

            <Link
              to="#"
              className="btn"
              style={{
                ...actionButtonStyle,
                background: "#387ed1",
                color: "#fff",
              }}
            >
              Open Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Funds;
