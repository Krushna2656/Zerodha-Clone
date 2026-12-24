import React from "react";

function RightSection({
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

        <div className="col-12 col-lg-4 mt-4 mt-lg-0 ps-5">
          <h1>{productName}</h1>

          <p>{ProductDescription}</p>

          <div className="d-flex flex-wrap gap-4">
            
            <a href={learnMore} style={{ textDecoration: "none" }}>
              Learn More <i className="fa fa-long-arrow-right"></i>
            </a>
          </div>
        </div>

        <div className="col-12 col-lg-8 text-center">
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

      </div>
    </div>
  );
}

export default RightSection;
