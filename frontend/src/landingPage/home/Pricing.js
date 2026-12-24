import React from "react";

function Pricing() {
  return (
    <div className="container">
      <div className="row pt-5">
        <div className="col-6">
          <h1 className="pt-3 pb-3">Unbeatable pricing</h1>
          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>

          <a href=" " style={{ textDecoration: "none" }}>
            {" "}
            See Pricing{" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>{" "}
          </a>
        </div>
        <div className="col-2">
          <img src="media\pricing-eq.svg"></img>
          <p>Free account opening</p>
        </div>
        <div className="col-2">
          <img src="media\pricing-eq.svg"></img>
          <p>Free equity delivery and direct mutual funds</p>
        </div>
        <div className="col-2">
          <img src="media\other-trades.svg"></img>
          <p>Intraday and F&O</p>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
