import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container">
      <div className="row mt-3 py-4 text-center">
        <h1>The Zerodha Universe</h1>

        <p className="mt-3">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="row mt-4 g-4">
          <div className="col-12 col-md-4">
            <img
              src="media/zerodhafundhouse.png"
              alt="Zerodha Fund House"
              style={{ width: "180px", height: "60px", objectFit: "contain" }}
            />
            <p className="text-muted mt-3 mx-auto" style={{ fontSize: "14px",maxWidth: "300px"}}>
              Our asset management venture that is creating simple and
              transparent index funds to help you save for your goals.
            </p>
          </div>

          <div className="col-12 col-md-4">
            <img
              src="media/sensibull-logo.svg"
              alt="Sensibull"
              style={{ width: "180px", height: "60px", objectFit: "contain" }}
            />
            <p className="text-muted mt-3 mx-auto" style={{ fontSize: "14px",maxWidth: "300px" }}>
              Options trading platform that lets you create strategies, analyze
              positions, and examine data points like open interest, FII/DII,
              and more.
            </p>
          </div>

          <div className="col-12 col-md-4">
            <img
              src="media/tijori.svg"
              alt="Tijori"
              style={{ width: "180px", height: "60px", objectFit: "contain" }}
            />
            <p className="text-muted mt-3 mx-auto" style={{ fontSize: "14px",maxWidth: "300px" }}>
              Investment research platform that offers detailed insights on
              stocks, sectors, supply chains, and more.
            </p>
          </div>

          <div className="col-12 col-md-4">
            <img
              src="media/streak-logo.png"
              alt="Streak"
              style={{ width: "180px", height: "60px", objectFit: "contain" }}
            />
            <p className="text-muted mt-3 mx-auto" style={{ fontSize: "14px",maxWidth: "300px" }}>
              Systematic trading platform that allows you to create and backtest
              strategies without coding.
            </p>
          </div>

          <div className="col-12 col-md-4">
            <img
              src="media/smallcase-logo.png"
              alt="Smallcase"
              style={{ width: "180px", height: "60px", objectFit: "contain" }}
            />
            <p className="text-muted mt-3 mx-auto" style={{ fontSize: "14px",maxWidth: "300px" }}>
              Thematic investing platform that helps you invest in diversified
              baskets of stocks on ETFs.
            </p>
          </div>

          <div className="col-12 col-md-4">
            <img
              src="media/ditto-logo.png"
              alt="Ditto"
              style={{ width: "180px", height: "60px", objectFit: "contain" }}
            />
            <p className="text-muted mt-3 mx-auto" style={{ fontSize: "14px",maxWidth: "300px" }}>
              Personalized advice on life and health insurance. No spam and no
              mis-selling. Sign up for free
            </p>
          </div>
        </div>
      </div>
      <Link
        to="/signup"
        className="p-2 mt-4 btn btn-primary fs-5 mb-5"
        style={{
          width: "clamp(160px, 25%, 250px)",
          margin: "0 auto",
          display: "block",
        }}
      >
        Sign up for free
      </Link>
    </div>
  );
}

export default Hero;
