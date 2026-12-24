
import React from "react";

function Hero() {
  return (
    <div>
      {/* Header Section */}
      <div style={{ backgroundColor: "#f5f5f5" }}>
        <div className="container py-5" >
          <div className="row align-items-center mb-4">
            <div className="col-8">
              <h1 className="fs-1">Support Portal</h1>
            </div>

            <div className="col-4 text-end">
              <button className="btn btn-primary px-4 py-2">
                My tickets
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="fa fa-search"></i>
            </span>

            <input
              type="text"
              className="form-control py-3"
              placeholder="Eg: How do I open my account, How do I activate F&O..."
            />
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="container mt-5 mb-5">
        <div className="row">

          {/* Left Side */}
          <div className="col-12 col-lg-8">

            {/* Account Opening */}
            <div className="border mb-4">
              <button
                className="btn w-100 text-start p-4 d-flex align-items-center"
                data-bs-toggle="collapse"
                data-bs-target="#accountOpening"
              >
                <i className="fa fa-plus-circle text-primary fs-4 me-4"></i>
                <h4 className="fs-5 mb-0 flex-grow-1">
                  Account Opening
                </h4>
                <i className="fa fa-chevron-down text-primary"></i>
              </button>

              <div className="collapse show" id="accountOpening">
                <div className="p-4 border-top">
                  <ul className="text-primary">
                    <li className="mb-4">
                      <a href="#" className="text-decoration-none text-primary">Resident individual</a>
                    </li>
                    <li className="mb-4">
                      <a href="#" className="text-decoration-none text-primary">Minor</a>
                    </li>
                    <li className="mb-4">
                      <a href="#" className="text-decoration-none text-primary">Non Resident Indian (NRI)</a>
                    </li>
                    <li className="mb-4">
                      <a href="#" className="text-decoration-none text-primary">Company, Partnership, HUF and LLP</a>
                    </li>
                    <li>
                      <a href="#" className="text-decoration-none text-primary">Glossary</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Your Zerodha Account */}
            <div className="border mb-4">
              <button
                className="btn w-100 text-start p-4 d-flex align-items-center"
                data-bs-toggle="collapse"
                data-bs-target="#zerodhaAccount"
              >
                <i className="fa fa-user-circle text-primary fs-4 me-4"></i>
                <h4 className="fs-5 mb-0 flex-grow-1">
                  Your Zerodha Account
                </h4>
                <i className="fa fa-chevron-down text-primary"></i>
              </button>

              <div className="collapse" id="zerodhaAccount">
                <div className="p-4 border-top">
                  <ul className="text-primary">
                    <li className="mb-4">
                      <a href="#" className="text-decoration-none text-primary">Login to your account</a>
                    </li>
                    <li className="mb-4">
                      <a href="#" className="text-decoration-none text-primary">Password and User ID</a>
                    </li>
                    <li className="mb-4">
                      <a href="#" className="text-decoration-none text-primary">Profile details</a>
                    </li>
                    <li className="mb-4">
                      <a href="#" className="text-decoration-none text-primary">Account modification</a>
                    </li>
                    <li>
                      <a href="#" className="text-decoration-none text-primary">Account closure</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Trading and Markets */}
            <div className="border mb-4">
              <button
                className="btn w-100 text-start p-4 d-flex align-items-center"
                data-bs-toggle="collapse"
                data-bs-target="#trading"
              >
                <i className="fa fa-line-chart text-primary fs-4 me-4"></i>
                <h4 className="fs-5 mb-0 flex-grow-1">
                  Trading and Markets
                </h4>
                <i className="fa fa-chevron-down text-primary"></i>
              </button>

              <div className="collapse" id="trading">
                <div className="p-4 border-top">
                  <ul className="text-primary">
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">Trading basics</a></li>
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">Equity trading</a></li>
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">Intraday trading</a></li>
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">Futures and Options</a></li>
                    <li><a href="#" className="text-decoration-none text-primary">Market timings</a></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Funds */}
            <div className="border mb-4">
              <button
                className="btn w-100 text-start p-4 d-flex align-items-center"
                data-bs-toggle="collapse"
                data-bs-target="#funds"
              >
                <i className="fa fa-inr text-primary fs-4 me-4"></i>
                <h4 className="fs-5 mb-0 flex-grow-1">Funds</h4>
                <i className="fa fa-chevron-down text-primary"></i>
              </button>

              <div className="collapse" id="funds">
                <div className="p-4 border-top">
                  <ul className="text-primary">
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">Add funds</a></li>
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">Withdraw funds</a></li>
                    <li><a href="#" className="text-decoration-none text-primary">Fund transfer</a></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Console */}
            <div className="border mb-4">
              <button
                className="btn w-100 text-start p-4 d-flex align-items-center"
                data-bs-toggle="collapse"
                data-bs-target="#console"
              >
                <i className="fa fa-desktop text-primary fs-4 me-4"></i>
                <h4 className="fs-5 mb-0 flex-grow-1">Console</h4>
                <i className="fa fa-chevron-down text-primary"></i>
              </button>

              <div className="collapse" id="console">
                <div className="p-4 border-top">
                  <ul className="text-primary">
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">Reports</a></li>
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">Profit and Loss</a></li>
                    <li><a href="#" className="text-decoration-none text-primary">Portfolio</a></li>
                  </ul>
                </div>
              </div>
            </div>
            {/* coin */}
            <div className="border mb-4">
              <button
                className="btn w-100 text-start p-4 d-flex align-items-center"
                data-bs-toggle="collapse"
                data-bs-target="#coin"
              >
                <i className="fa fa-desktop text-primary fs-4 me-4"></i>
                <h4 className="fs-5 mb-0 flex-grow-1">Coin</h4>
                <i className="fa fa-chevron-down text-primary"></i>
              </button>

              <div className="collapse" id="coin">
                <div className="p-4 border-top">
                  <ul className="text-primary">
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">Mutual funds</a></li>
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">National Pension Scheme (NPS)</a></li>
                    <li className="mb-4"><a href="#" className="text-decoration-none text-primary">Fixed Deposit (FD) </a></li>
                  </ul>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side */}
          <div className="col-12 col-lg-4">

            {/* Announcements */}
            <div
              className="p-4 mb-4"
              style={{
                backgroundColor: "#fff4e5",
                borderLeft: "10px solid orange",
              }}
            >
              <ul className="mb-0">
                <li className="mb-3">
                  <a href="#" className="text-primary">
                    Latest exchange and transaction updates
                  </a>
                </li>
                <li>
                  <a href="#" className="text-primary">
                    Important trading announcements
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="border">
              <div className="p-3" style={{ backgroundColor: "#f5f5f5" }}>
                <h5 className="mb-0">Quick links</h5>
              </div>

              <div className="p-3 border-top">
                <a href="#" className="text-decoration-none text-primary">
                  1. Track account opening
                </a>
              </div>

              <div className="p-3 border-top">
                <a href="#" className="text-decoration-none text-primary">
                  2. Track segment activation
                </a>
              </div>

              <div className="p-3 border-top">
                <a href="#" className="text-decoration-none text-primary">
                  3. Intraday margins
                </a>
              </div>

              <div className="p-3 border-top">
                <a href="#" className="text-decoration-none text-primary">
                  4. Kite user manual
                </a>
              </div>

              <div className="p-3 border-top">
                <a href="#" className="text-decoration-none text-primary">
                  5. Contact support
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
