const ingredients = [
  {
    img: "img/others/ingredients_item01.png",
    alt: "Café Oro Exportable",
    title: "Café Oro Exportable",
    description:
      "Cultivado por mujeres rurales en Pueblo Nuevo, Estelí. Café de alta calidad, seleccionado a mano, con prácticas agroecológicas y compromiso comunitario.",
    delay: ".2s",
  },
  {
    img: "img/others/ingredients_item02.png",
    alt: "Miel de Abejas",
    title: "Miel de Abejas",
    description:
      "Miel pura, artesanal, producida respetando la biodiversidad y el bienestar de las abejas. Apoya la salud, el sabor natural y el empoderamiento femenino.",
    delay: ".3s",
  },
  {
    img: "img/others/ingredients_item03.png",
    alt: "Flor de Jamaica",
    title: "Flor de Jamaica",
    description:
      "Cultivada y procesada artesanalmente por las socias, ideal para infusiones y recetas saludables. Mantiene viva la tradición agrícola familiar y comunitaria.",
    delay: ".4s",
  },
  {
    img: "img/others/ingredients_item04.png",
    alt: "Compromiso Social y Agroecológico",
    title: "Compromiso Social y Agroecológico",
    description:
      "Cada producto refleja el esfuerzo colectivo, la sostenibilidad y el empoderamiento de las mujeres rurales, promoviendo el desarrollo local y la equidad.",
    delay: ".5s",
  },
];

export default function ProductIngredients() {
  return (
    <section id="ingredient" className="ingredients-area">
      <div className="container">
        <div className="row align-items-center justify-content-center">
          <div className="col-xl-5 col-lg-6 col-md-7">
            <div className="ingredients-img">
              <img src="img/products/features_product01.png" alt="img" />
              <img
                src="img/others/ingredients_shape.png"
                alt="img"
                className="shape"
              />
            </div>
          </div>
          <div className="col-xl-7 col-lg-9">
            <div className="ingredients-items-wrap">
              <div className="section-title mb-60">
                <p className="sub-title">
                  Productos Agroecológicos y Comunitarios
                </p>
                <h2 className="title">Ingredientes de COOPAMUJER R.L.</h2>
              </div>
              <div className="row justify-content-center justify-content-lg-start">
                {ingredients.map((item) => (
                  <div className="col-md-6 col-sm-8" key={item.title}>
                    <div
                      className="ingredients-item wow fadeInUp"
                      data-wow-delay={item.delay}
                    >
                      <div className="ingredients-thumb">
                        {/* <img src={item.img} alt={item.alt} /> */}
                        <img className="w-[88px] h-[100px] bg-gray-300"></img>
                      </div>
                      <div className="ingredients-content">
                        <h5 className="title">{item.title}</h5>
                        <p>{item.description}</p>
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
