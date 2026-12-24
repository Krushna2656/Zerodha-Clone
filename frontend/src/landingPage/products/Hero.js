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
    <div className="container pb-5">
      <div className="text-center  pt-5 mt-5 mb-5">
        <h2 className="mb-3">Zerodha Products</h2>
        <p className=" fs-5">Sleek, modern, and intuitive trading platforms</p>
        <p className=" fs-6">
          Check out our{" "}
          <a href="" style={{ textDecoration: "none" }}>
            {" "}
            investment offerings{" "}
          </a>
          <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
        </p>
      </div>
    </div>
  );
}

export default Hero;
