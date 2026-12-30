import React from "react";

const features = [
  {
    icon: "flaticon-tape-measure",
    title: "Cosechas con Identidad",
    description:
      "Nuestros productos nacen de la tradición, la tierra y el trabajo colectivo de mujeres rurales.",
  },
  {
    icon: "flaticon-test",
    title: "Agroecología Viva",
    description:
      "Cultivamos respetando la biodiversidad, cuidando la tierra para hoy y para el mañana.",
  },
  {
    icon: "flaticon-weight",
    title: "Mujeres que Transforman",
    description:
      "Cada socia representa una historia de cambio, empoderamiento y futuro compartido.",
  },
  {
    icon: "flaticon-abs",
    title: "Sabor con Propósito",
    description:
      "Ofrecemos calidad y autenticidad: café oro, miel pura y Jamaica con esencia campesina.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="features-area features-bg bg-[url(/img/bg/features_bg.webp)] bg-top bg-no-repeat"
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xxl-6 col-lg-5 order-0 order-lg-2">
            <div
              className="features-img flex justify-center wow featuresRollOut"
              data-wow-delay=".3s"
            >
              <img width="500" height="500" src="img/others/features_img.webp" alt="Features" />
            </div>
          </div>
          <div className="col-xxl-6 col-lg-7">
            <div className="features-items-wrap">
              <div className="row justify-content-center">
                {features.map((feature, index) => (
                  <div className="col-md-6 col-sm-8" key={index}>
                    <div className="features-item">
                      <div className="features-icon">
                        <i className={feature.icon}></i>
                      </div>
                      <div className="features-content">
                        <h2 className="title">{feature.title}</h2>
                        <p>{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
