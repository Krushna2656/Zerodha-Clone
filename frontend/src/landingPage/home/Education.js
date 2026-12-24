import React from "react";

function Education() {
  return (
    <div className="container mb-5">
      <div className="row pt-5">
        <div className="col-6">
          <img src="media/index-education.svg" style={{ width: "80%" }}></img>
        </div>
        <div className="col-6 mt-4">
          <h1 className="fs-3 pb-3">Free and open market education</h1>
          <p>
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href=" " style={{ textDecoration: "none" }}>
            {" "}
            Versity{" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>{" "}
          </a>

          <p className="pt-3">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href=" " style={{ textDecoration: "none" }}>
            {" "}
            TradingQ&A{" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>{" "}
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
