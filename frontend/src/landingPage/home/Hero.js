
import React, { useEffect } from "react";
import { Link } from "react-router-dom";

function Hero() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  return (
    <div className="container p-5">
      <div className="row text-center">
        <img src="media/homeHero.png" alt="Hero Image" className="mb-3" />
        <h1 className="mt-2"> Invest in everything </h1>
        <p>
          Online platform to invest in stocks, IPOs, derivatives, mutual funds,
          ETFs, bonds, and more.
        </p>

        <Link
          to="/signup"
          className="p-3 btn btn-primary fs-5"
          style={{
            width: "clamp(180px, 25%, 300px)",
            margin: "0 auto",
            display: "block",
          }}
        >
          Sign up for free
        </Link>
      </div>
    </div>
  );
}

export default Hero;
