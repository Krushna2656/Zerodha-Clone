
import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API from "../config";

const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(() => {
    axios
      .get(`${API}/allOrders`)
      .then((res) => {
        setAllOrders(res.data);
      })
      .catch((err) => {
        console.log("Orders Fetch Error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchOrders();

    window.addEventListener("ordersUpdated", fetchOrders);

    return () => {
      window.removeEventListener("ordersUpdated", fetchOrders);
    };
  }, [fetchOrders]);

  if (loading) {
    return (
      <div className="orders" style={{ padding: "20px" }}>
        Loading...
      </div>
    );
  }

  return (
    <div
      className="orders"
      style={{
        padding: "25px 30px",
        width: "100%",
        boxSizing: "border-box",
        color: "#444",
      }}
    >
      {/* Orders Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "22px",
          borderBottom: "1px solid #eee",
          paddingBottom: "14px",
        }}
      >
        <h5 style={{ margin: 0, fontWeight: "400", color: "#444" }}>
          Orders
        </h5>

        <span style={{ fontSize: "13px", color: "#999" }}>
          {allOrders.length} orders
        </span>
      </div>

      {allOrders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "65px 10px" }}>
          <p style={{ color: "#999", fontSize: "14px" }}>
            You haven't placed any orders yet.
          </p>

          <Link
            to="/"
            style={{
              color: "#387ed1",
              textDecoration: "none",
              fontSize: "13px",
            }}
          >
            Start trading
          </Link>
        </div>
      ) : (
        <div style={{ width: "100%", overflow: "hidden" }}>
          <table
            style={{
              width: "100%",
              tableLayout: "fixed",
              borderCollapse: "collapse",
              fontSize: "13px",
              textAlign: "left",
            }}
          >
            <thead>
              <tr style={{ color: "#999", borderBottom: "1px solid #eee" }}>
                <th style={{ width: "30%", padding: "12px 10px", fontWeight: "400" }}>
                  Instrument
                </th>

                <th style={{ width: "15%", padding: "12px 10px", fontWeight: "400" }}>
                  Type
                </th>

                <th style={{ width: "15%", padding: "12px 10px", fontWeight: "400" }}>
                  Qty.
                </th>

                <th style={{ width: "20%", padding: "12px 10px", fontWeight: "400" }}>
                  Price
                </th>

                <th style={{ width: "20%", padding: "12px 10px", fontWeight: "400", textAlign: "right" }}>
                  Value
                </th>
              </tr>
            </thead>

            <tbody>
              {allOrders.map((order) => (
                <tr
                  key={order._id}
                  style={{ borderBottom: "1px solid #f1f1f1" }}
                >
                  <td
                    style={{
                      padding: "15px 10px",
                      color: "#387ed1",
                      fontWeight: "500",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {order.name}
                  </td>

                  <td
                    style={{
                      padding: "15px 10px",
                      color: order.mode === "BUY" ? "#26a69a" : "#df514c",
                    }}
                  >
                    {order.mode}
                  </td>

                  <td style={{ padding: "15px 10px" }}>
                    {order.qty}
                  </td>

                  <td style={{ padding: "15px 10px" }}>
                    {Number(order.price).toFixed(2)}
                  </td>

                  <td style={{ padding: "15px 10px", textAlign: "right" }}>
                    {(Number(order.qty) * Number(order.price)).toFixed(2)}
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

export default Orders;
