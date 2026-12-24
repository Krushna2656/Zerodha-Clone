import React from "react";

function Awards() {
  return (
    <div className="container p-5 mb-5">
      <div className="row">
        <div className="col-6">
          <img
            src="media/awards.svg"
            alt="Awards"
            style={{ width: "80%" }}
          ></img>
        </div>
        <div className="col-6 mt-3">
          <h1>Largest Stock Broker In India</h1>
          <p>
            2+ million Zerodha clint contributes to over 15% of all retail
            volumes in india daily by trading and investing in:
          </p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li>
                  <p>Futures and Options</p>
                </li>
                <li>
                  <p>Commodity derivatives</p>
                </li>
                <li>
                  <p>Currency derivatives</p>
                </li>
              </ul>
            </div>

            <div className="col-6">
              <ul>
                <li>
                  <p>Stocks & IPOs</p>
                </li>
                <li>
                  <p>Direct mutual funds</p>
                </li>
                <li>
                  <p>Bonds and Govt. Securities</p>
                </li>
              </ul>
            </div>
          </div>
          <img src="media\pressLogos.png" style={{ width: "95%" }}></img>
        </div>
      </div>
    </div>
  );
}

export default Awards;
