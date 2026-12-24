import React, { useEffect } from "react";

function Hero() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);
  return (
    <div className="container">
      <div className="row p-5 mt-5">
        <div className="col-12 text-center">
          <h1 className="fs-2">Charges</h1>
          <p className="mt-3 text-muted fs-4">List of all charges and taxes</p>
        </div>
      </div>

      {/* Pricing Sections */}
      <div className="row pt-5 justify-content-center">
        <div className="col-12 col-md-4 text-center mb-4">
          <img
            src="media/pricing-eq.svg"
            alt="Equity delivery"
            style={{ maxWidth: "200px" }}
          />
          <h4>Free equity delivery</h4>
          <p
            className="text-muted"
            style={{ maxWidth: "300px", margin: "auto" }}
          >
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>

        <div className="col-12 col-md-4 text-center mb-4">
          <img
            src="media/pricing-eq.svg"
            alt="Intraday trades"
            style={{ maxWidth: "200px" }}
          />
          <h4>Intraday and F&O trades</h4>
          <p
            className="text-muted"
            style={{ maxWidth: "350px", margin: "auto" }}
          >
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>

        <div className="col-12 col-md-4 text-center mb-4">
          <img
            src="media/other-trades.svg"
            alt="Direct mutual funds"
            style={{ maxWidth: "200px" }}
          />
          <h4>Free direct MF</h4>
          <p
            className="text-muted"
            style={{ maxWidth: "300px", margin: "auto" }}
          >
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>

      {/* Pricing Table */}
      <div className="row mt-5 ml-5">
        <div className="col-12">
          {/* Tabs */}
          <ul
            className="nav nav-tabs mb-4"
            style={{ maxWidth: "1100px", margin: "auto" }}
          >
            <li className="nav-item">
              <a className="nav-link active" href="#equity">
                Equity
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#currency">
                Currency
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#commodity">
                Commodity
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#us-equity">
                US Equity
              </a>
            </li>
          </ul>

          {/* Table */}
          <div
            className="table-responsive"
            style={{ maxWidth: "1300px", margin: "auto" }}
          >
            <table
              className="table table-bordered align-middle"
              style={{ maxWidth: "1100px", margin: "auto" }}
            >
              <thead>
                <tr className="text-center">
                  <th></th>
                  <th>Equity delivery</th>
                  <th>Equity intraday</th>
                  <th>F&O - Futures</th>
                  <th>F&O - Options</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Brokerage</td>
                  <td>Zero Brokerage</td>
                  <td>0.03% or Rs. 20/executed order whichever is lower</td>
                  <td>0.03% or Rs. 20/executed order whichever is lower</td>
                  <td>Flat Rs. 20 per executed order</td>
                </tr>

                <tr>
                  <td>STT/CTT</td>
                  <td>0.1% on buy & sell</td>
                  <td>0.025% on the sell side</td>
                  <td>0.05% on the sell side</td>
                  <td>
                    <ul>
                      <li>
                        0.15% of the intrinsic value on options that are bought
                        and exercised
                      </li>
                      <li>0.15% on sell side (on premium)</li>
                    </ul>
                  </td>
                </tr>

                <tr>
                  <td>Transaction charges</td>
                  <td>
                    NSE: 0.00307% <br />
                    BSE: 0.00375%
                  </td>
                  <td>
                    NSE: 0.00307% <br />
                    BSE: 0.00375%
                  </td>
                  <td>
                    NSE: 0.00183% <br />
                    BSE: 0
                  </td>
                  <td>
                    NSE: 0.03553% (on premium) <br />
                    BSE: 0.0325% (on premium)
                  </td>
                </tr>

                <tr>
                  <td>GST</td>
                  <td>
                    18% on (brokerage + SEBI charges + transaction charges)
                  </td>
                  <td>
                    18% on (brokerage + SEBI charges + transaction charges)
                  </td>
                  <td>
                    18% on (brokerage + SEBI charges + transaction charges)
                  </td>
                  <td>
                    18% on (brokerage + SEBI charges + transaction charges)
                  </td>
                </tr>

                <tr>
                  <td>SEBI charges</td>
                  <td>₹10 / crore</td>
                  <td>₹10 / crore</td>
                  <td>₹10 / crore</td>
                  <td>₹10 / crore</td>
                </tr>

                <tr>
                  <td>Stamp charges</td>
                  <td>0.015% or ₹1500 / crore on buy side</td>
                  <td>0.003% or ₹300 / crore on buy side</td>
                  <td>0.002% or ₹200 / crore on buy side</td>
                  <td>0.003% or ₹300 / crore on buy side</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-4 text-center fs-5">
              {" "}
              <a href="" style={{ textDecoration: "none" }}>
                Calculate your costs upfront
              </a>{" "}
              using our brokerage calculator
            </p>
          </div>
          
          {/* Charges for account opening */}
          <div className="row mt-5 mb-5">
            <div className="col-12">
              <h3 className="fs-4 mb-4" style={{ maxWidth: "1100px", margin: "auto" }}>Charges for account opening</h3>

              <div className="table-responsive" style={{ maxWidth: "1100px", margin: "auto" }}>
                <table className="table table-bordered align-middle">
                  <thead>
                    <tr>
                      <th style={{ width: "62%" }}>Type of account</th>
                      <th>Charges</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>Individual account</td>
                      <td>
                        <span className="badge bg-success">FREE</span>
                      </td>
                    </tr>

                    <tr>
                      <td>Minor account</td>
                      <td>
                        <span className="badge bg-success">FREE</span>
                      </td>
                    </tr>

                    <tr>
                      <td>NRI account</td>
                      <td>₹ 500</td>
                    </tr>

                    <tr>
                      <td>HUF account</td>
                      <td>
                        <span className="badge bg-success">FREE</span>
                        &nbsp;(online) / ₹ 500 (offline)
                      </td>
                    </tr>

                    <tr>
                      <td>
                        Partnership, LLP, and Corporate accounts (offline only)
                      </td>
                      <td>₹ 500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
