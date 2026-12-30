import React from "react";

const products = [
  {
    id: 1,
    title: "Miel Pura de Abeja",
    quantity: "Dulzura natural que nace del respeto a la colmena",
    description:
      "Recolectada con cuidado por mujeres campesinas, nuestra miel artesanal conserva sus propiedades naturales y refleja una relación armónica entre abejas y productoras. Ideal para endulzar tu vida con salud y conciencia.",
    price: "$89.99",
    oldPrice: "$117.99",
    mainImg: "/img/products/features_product01.webp",
    shapeImg: "/img/others/pattner-product.webp",
    color: "#FEE431"
  },
  {
    id: 2,
    title: "Café Oro de Altura",
    quantity: "Tradición en cada grano, orgullo en cada sorbo",
    description:
      "Cosechado a mano en las montañas de Estelí, nuestro café Oro destaca por su aroma intenso y sabor equilibrado. Es un tributo al trabajo constante y la sabiduría agrícola de nuestras socias.",
    price: "$59.99",
    oldPrice: "$79.99",
    mainImg: "/img/products/features_product02.webp",
    shapeImg: "/img/others/pattner-product.webp",
  },
  {
    id: 3,
    title: "Flor de Jamaica Artesanal",
    quantity: "Color, sabor y herencia campesina",
    description:
      "Cultivada con técnicas agroecológicas, secada al sol y seleccionada con esmero, nuestra Jamaica ofrece una bebida vibrante, refrescante y rica en beneficios, hecha con manos que preservan la tradición.",
    price: "$69.99",
    oldPrice: "$89.99",
    mainImg: "/img/products/features_product03.webp",
    shapeImg: "/img/others/pattner-product.webp",
  },
];

export default function FeaturesProductsSection() {
  return (
    <section id="products" className="features-products">
      <div className="container">
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`features-products-wrap ${
              index % 2 === 0 ? "row" : "row flex-row-reverse"
            }`}
          >
            <div className="row justify-content-center">
              <div className="col-lg-6 col-md-8 bg-[url(/img/others/pattner-product.webp)] bg-center bg-no-repeat">
                <div className="features-products-thumb">
                  <div className="main-img">
                    <img loading="lazy" width="720" height="1080" src={product.mainImg} alt="img" />
                  </div>
                  {/* <img src={product.shapeImg} alt="img" className="shape-img" /> */}
                </div>
              </div>
              <div className="col-lg-6 col-md-10">
                <div className="features-product-content">
                  <h2 className="title">
                    <a href="#">{product.title}</a>
                  </h2>
                  <p className="features-product-quantity">
                    {product.quantity}
                  </p>
                  <p>{product.description}</p>
                  {/* <div className="features-product-bottom">
                    <a href="#" className="btn">
                      comprar ahora
                    </a>
                    <span className="price">
                      {product.price}{" "}
                      <span className="old-price">{product.oldPrice}</span>
                    </span>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="fp-shapes-wrap">
        <div className="fp-shape-one">
          <img width="115" height="214"
            src="/img/others/features_sec_shape01.webp"
            alt="shape"
            className="paroller"
            data-paroller-factor="0.25"
            data-paroller-factor-lg="0.20"
            data-paroller-factor-md="0.25"
            data-paroller-factor-sm="0.10"
            data-paroller-type="foreground"
            data-paroller-direction="vertical"
          />
        </div>
        <div className="fp-shape-two">
          <img width="123" height="177"
            src="/img/others/features_sec_shape02.webp"
            alt="shape"
            className="paroller"
            data-paroller-factor="-0.25"
            data-paroller-factor-lg="0.20"
            data-paroller-factor-md="0.25"
            data-paroller-factor-sm="0.10"
            data-paroller-type="foreground"
            data-paroller-direction="vertical"
          />
        </div>
        <div className="fp-shape-three">
          <img width="113" height="142"
            src="/img/others/features_sec_shape03.webp"
            alt="shape"
            className="paroller"
            data-paroller-factor="0.25"
            data-paroller-factor-lg="0.20"
            data-paroller-factor-md="0.25"
            data-paroller-factor-sm="0.10"
            data-paroller-type="foreground"
            data-paroller-direction="vertical"
          />
        </div>
      </div>
      <div className="fp-circle one"></div>
      <div className="fp-circle two"></div>
      <div className="fp-circle three"></div>
      <div className="fp-circle four"></div>
      <div className="fp-circle five"></div>
    </section>
  );
}
