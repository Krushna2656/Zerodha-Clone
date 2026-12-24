import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row mb-5">
        <h1 className="fs-3 text-center ">People</h1>
      </div>

      <div
        className="row  text-muted fs-6"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-5 text-center pt-0">
          <img
            src="media/Krushna_Jadhav.jpeg"
            style={{ borderRadius: "100%", width: "50%" }}
          ></img>
          <h4 className="mt-4">Krushna Jadhav</h4>
          <h6>Founder, CEO</h6>
        </div>
        <div className="col-7 pt-0 mt-0">
          <p className="mt-2">
            Krushna bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on
            <a href=" " style={{ textDecoration: "none" }}>
              {" "}
              Homepage
            </a>{" "}
            /
            <a href=" " style={{ textDecoration: "none" }}>
              {" "}
              TradingQnA
            </a>{" "}
            /
            <a href=" " style={{ textDecoration: "none" }}>
              {" "}
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
