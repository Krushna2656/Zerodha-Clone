
import React from "react";

function LeftSection({
  imageURL,
  productName,
  ProductDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container ">
      <div className="row mt-5 py-4 align-items-center">

        <div className="col-12 col-lg-6 text-center">
          <img
            src={imageURL || "media/products-kite.png"}
            alt={productName}
            style={{
              width: "100%",
              maxWidth: "550px",
              height: "auto",
            }}
          />
        </div>

        <div className="col-12 col-lg-6 mt-4 mt-lg-0">
          <h1>{productName}</h1>

          <p>{ProductDescription}</p>

          <div className="d-flex flex-wrap gap-4">
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              Try Demo <i className="fa fa-long-arrow-right"></i>
            </a>

            <a href={learnMore} style={{ textDecoration: "none", paddingLeft:"75px" }}>
              Learn More <i className="fa fa-long-arrow-right"></i>
            </a>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
            <a href={googlePlay}>
              <img
                src="media/google-play-badge.svg"
                alt="Google Play"
                style={{ width: "170px" }}
              />
            </a>

            <a href={appStore}>
              <img
                src="media/appstore-badge.svg"
                alt="App Store"
                style={{ width: "170px" }}
              />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default LeftSection;
