
import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./SellActionWindow.css";
import API from "../config";

const SellActionWindow = ({ uid, price }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(price || 0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { closeSellWindow } = useContext(GeneralContext);

  const handleSellClick = async () => {
    const qty = Number(stockQuantity);
    const sellingPrice = Number(stockPrice);

    if (!Number.isInteger(qty) || qty <= 0) {
      alert("Please enter a valid quantity");
      return;
    }

    if (!Number.isFinite(sellingPrice) || sellingPrice <= 0) {
      alert("Please enter a valid price");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await axios.post(`${API}/newOrder`, {
        name: uid,
        qty: qty,
        price: sellingPrice,
        mode: "SELL",
      });

      window.dispatchEvent(new Event("ordersUpdated"));

      //alert(response.data.message || "Sell order successful!");

      closeSellWindow();
    } catch (error) {
      console.log("Sell Order Error:", error);

      //alert(error.response?.data?.message || "Unable to place sell order");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="sell-window-overlay">
      <div className="sell-window">
        <div className="sell-window-header">
          <h4>Sell {uid}</h4>
          <button onClick={closeSellWindow}>&times;</button>
        </div>

        <div className="sell-window-body">
          <div className="sell-inputs">
            <fieldset>
              <legend>Qty.</legend>
              <input
                type="number"
                min="1"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
              />
            </fieldset>

            <fieldset>
              <legend>Price</legend>
              <input
                type="number"
                min="0"
                step="0.05"
                value={stockPrice}
                onChange={(e) => setStockPrice(e.target.value)}
              />
            </fieldset>
          </div>

          <p className="sell-total">
            Total Amount: ₹
            {(Number(stockQuantity) * Number(stockPrice)).toFixed(2)}
          </p>
        </div>

        <div className="sell-window-footer">
          <button
            className="sell-cancel-btn"
            onClick={closeSellWindow}
            disabled={isSubmitting}
          >
            Cancel
          </button>

          <button
            className="sell-confirm-btn"
            onClick={handleSellClick}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : "Sell"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;
