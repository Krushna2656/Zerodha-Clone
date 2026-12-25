
import React, { useState, useEffect } from "react";
import axios from "axios";
import API from "../config";

const MarketData = () => {
  const [marketData, setMarketData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API}/market-data`)
      .then((res) => {
        const data = res.data;

        // Handle API response
        const records = Array.isArray(data)
          ? data
          : data.data || data.results || [];

        setMarketData(records);
      })
      .catch((err) => {
        console.log("Market Data Error:", err);
        setError("Unable to fetch market data.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const formatValue = (value) => {
    return value !== undefined && value !== null
      ? Number(value).toFixed(2)
      : "-";
  };

  return (
    <div
      style={{
        padding: "25px 30px",
        width: "100%",
        boxSizing: "border-box",
        color: "#444",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #eee",
          paddingBottom: "14px",
          marginBottom: "22px",
        }}
      >
        <h5 style={{ margin: 0, fontWeight: "400" }}>
          Market Data
        </h5>

        <span style={{ fontSize: "13px", color: "#999" }}>
          Historical Market Prices
        </span>
      </div>

      {loading ? (
        <p>Loading market data...</p>
      ) : error ? (
        <p style={{ color: "#df514c" }}>{error}</p>
      ) : marketData.length === 0 ? (
        <p style={{ color: "#999" }}>
          No market data available.
        </p>
      ) : (
        <div style={{ width: "100%", overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "13px",
              textAlign: "left",
            }}
          >
            <thead>
              <tr style={{ color: "#999", borderBottom: "1px solid #eee" }}>
                {["Date", "Open", "High", "Low", "Close", "Volume"].map(
                  (heading) => (
                    <th
                      key={heading}
                      style={{
                        padding: "13px 10px",
                        fontWeight: "400",
                      }}
                    >
                      {heading}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody>
              {marketData.map((item, index) => (
                <tr
                  key={item.date || item.timestamp || index}
                  style={{ borderBottom: "1px solid #f1f1f1" }}
                >
                  <td style={{ padding: "14px 10px" }}>
                    {item.date || item.timestamp || "-"}
                  </td>

                  <td style={{ padding: "14px 10px" }}>
                    {formatValue(item.open)}
                  </td>

                  <td style={{ padding: "14px 10px" }}>
                    {formatValue(item.high)}
                  </td>

                  <td style={{ padding: "14px 10px" }}>
                    {formatValue(item.low)}
                  </td>

                  <td style={{ padding: "14px 10px" }}>
                    {formatValue(item.close)}
                  </td>

                  <td style={{ padding: "14px 10px" }}>
                    {item.volume ?? "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MarketData;
