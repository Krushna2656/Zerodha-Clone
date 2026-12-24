
import React from "react";

function Brokerage() {
  return (
    <div className="container">

      {/* Hero Section */}
      <div className="row mt-5 mb-5">
        <div className="col-12 text-center">
          <h1 className="fs-2">Brokerage Charges</h1>
          <p className="text-muted fs-5 mt-3">
            Simple, transparent and affordable pricing for every trade.
          </p>
        </div>
      </div>

      {/* Brokerage Cards */}
      <div className="row justify-content-center g-4 mb-5" style={{ maxWidth: "1100px", margin: "auto" }}>

        <div className="col-12 col-md-4">
          <div className="card h-100 text-center p-4 border-0 shadow-sm">
            <h5>Equity Delivery</h5>
            <h2 className="text-success mt-3">₹ 0</h2>
            <p className="text-muted mt-2">
              Zero brokerage on all equity delivery investments.
            </p>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card h-100 text-center p-4 border-0 shadow-sm">
            <h5>Intraday Trading</h5>
            <h2 className="mt-3">₹ 20</h2>
            <p className="text-muted mt-2">
              0.03% or ₹20 per executed order, whichever is lower.
            </p>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card h-100 text-center p-4 border-0 shadow-sm">
            <h5>Futures & Options</h5>
            <h2 className="mt-3">₹ 20</h2>
            <p className="text-muted mt-2">
              Flat ₹20 per executed order on options and applicable
              futures brokerage.
            </p>
          </div>
        </div>

      </div>

      {/* Detailed Charges */}
      <div className="row mb-5" style={{ maxWidth: "1100px", margin: "auto" }}>
        <div className="col-12">

          <h3 className="fs-4 mb-4">Brokerage Details</h3>

          <div className="table-responsive">
            <table className="table table-bordered align-middle">

              <thead className="table-light">
                <tr>
                  <th>Segment</th>
                  <th>Brokerage Charges</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Equity Delivery</td>
                  <td>₹ 0 (Free)</td>
                </tr>

                <tr>
                  <td>Equity Intraday</td>
                  <td>0.03% or ₹ 20 per executed order, whichever is lower</td>
                </tr>

                <tr>
                  <td>Equity Futures</td>
                  <td>0.03% or ₹ 20 per executed order, whichever is lower</td>
                </tr>

                <tr>
                  <td>Equity Options</td>
                  <td>Flat ₹ 20 per executed order</td>
                </tr>

                <tr>
                  <td>Currency Futures & Options</td>
                  <td>As per applicable brokerage plan</td>
                </tr>

                <tr>
                  <td>Commodity Futures & Options</td>
                  <td>As per applicable brokerage plan</td>
                </tr>
              </tbody>

            </table>
          </div>

        </div>
      </div>

      {/* Other Charges */}
      <div className="row mb-5" style={{ maxWidth: "1100px", margin: "auto" }}>
        <div className="col-12">

          <h3 className="fs-4 mb-4">Other Applicable Charges</h3>

          <div className="table-responsive">
            <table className="table table-bordered align-middle">

              <thead className="table-light">
                <tr>
                  <th>Charge Type</th>
                  <th>Description</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>STT / CTT</td>
                  <td>Securities Transaction Tax / Commodity Transaction Tax</td>
                </tr>

                <tr>
                  <td>Transaction Charges</td>
                  <td>Exchange transaction charges</td>
                </tr>

                <tr>
                  <td>GST</td>
                  <td>18% on applicable brokerage and other specified charges</td>
                </tr>

                <tr>
                  <td>SEBI Charges</td>
                  <td>Applicable regulatory charges</td>
                </tr>

                <tr>
                  <td>Stamp Duty</td>
                  <td>Applicable government stamp duty charges</td>
                </tr>
              </tbody>

            </table>
          </div>

        </div>
      </div>

      {/* Note Section */}
      <div className="row mb-5" style={{ maxWidth: "1100px", margin: "auto" }}>
        <div className="col-12">
          <div className="p-4 bg-light rounded">

            <h5>Important Information</h5>

            <p className="text-muted mb-2">
              Brokerage is charged on executed orders. Other statutory
              charges such as STT, GST, exchange transaction charges,
              SEBI charges and stamp duty may also apply.
            </p>

            <p className="text-muted mb-0">
              Actual charges may vary depending on the trading segment
              and applicable regulations.
            </p>

          </div>
        </div>
      </div>

    </div>
  );
}

export default Brokerage;
