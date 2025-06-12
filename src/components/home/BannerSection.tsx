import React from "react";

export default function BannerSection() {
  return (
    <section className="banner-area">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xxl-8 col-xl-7 col-lg-8 col-md-10">
            <div className="banner-content text-center">
              <p className="banner-caption">
                ...Sabores que nacen del esfuerzo y la tierra...
              </p>
              <h2 className="title">
                Cultivado con amor, cosechado por mujeres rurales.
              </h2>
              <a href="#" className="btn btn-two">
                Nuestros productos
              </a>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="banner-images flex justify-center">
              <img
                src="img/banner/banner_img01.png"
                alt="img"
                className="main-img"
              />
              <img
                src="img/banner/banner_round_bg.png"
                alt="img"
                className="bg-shape"
              />
            </div>
          </div>
        </div>
      </div>
      {/* <div className="banner-shape one">
        <img
          src="img/banner/banner_shape01.png"
          alt="shape"
          className="wow bannerFadeInLeft"
          data-wow-delay=".2s"
          data-wow-duration="2s"
        />
      </div> */}
      {/* <div className="banner-shape two">
        <img
          src="img/banner/banner_shape02.png"
          alt="shape"
          className="wow bannerFadeInRight"
          data-wow-delay=".2s"
          data-wow-duration="2s"
        />
      </div> */}
      {/* <div className="banner-shape three">
        <img
          src="img/banner/banner_shape03.png"
          alt="shape"
          className="wow bannerFadeInDown"
          data-wow-delay=".2s"
          data-wow-duration="2s"
        />
      </div> */}
      {/* <div className="banner-shape four">
        <img
          src="img/banner/banner_shape04.png"
          alt="shape"
          className="wow bannerFadeInDown"
          data-wow-delay=".2s"
          data-wow-duration="2s"
        />
      </div> */}
    </section>
  );
}
