import React from "react";

import Awards from "./Awards";
import Hero from "./Hero";
import Stats from "./Stats";
import Pricing from "./Pricing";
import Education from "./Education";
import OpenAccount from "../OpenAccount";
import Navbar from "../Navbar";
import Footer from "../Footer";

const containerStyle = {
  width: "100%",
  maxWidth: "1140px",
  margin: "0 auto",
  paddingLeft: "24px",
  paddingRight: "24px",
  boxSizing: "border-box",
};

function HomePage() {
  return (
    <>
      <main style={containerStyle}>
        <Hero />
        <Awards />
        <Stats />
        <Pricing />
        <Education />
        <OpenAccount />
      </main>
    </>
  );
}

export default HomePage;
