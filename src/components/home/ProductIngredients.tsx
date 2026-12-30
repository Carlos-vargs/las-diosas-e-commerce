import { Coffee, Droplet, Flower2, Users } from "lucide-react";

const ingredients = [
  {
    Icon: Coffee,
    title: "Café Oro Exportable",
    description:
      "Cultivado por mujeres rurales en Pueblo Nuevo, Estelí. Café de alta calidad, seleccionado a mano, con prácticas agroecológicas y compromiso comunitario.",
    delay: ".2s",
  },
  {
    Icon: Droplet,
    title: "Miel de Abejas",
    description:
      "Miel pura, artesanal, producida respetando la biodiversidad y el bienestar de las abejas. Apoya la salud, el sabor natural y el empoderamiento femenino.",
    delay: ".3s",
  },
  {
    Icon: Flower2,
    title: "Flor de Jamaica",
    description:
      "Cultivada y procesada artesanalmente por las socias, ideal para infusiones y recetas saludables. Mantiene viva la tradición agrícola familiar y comunitaria.",
    delay: ".4s",
  },
  {
    Icon: Users,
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
              <img width="720" height="1080" src="img/products/features_product01.webp" alt="img" />
              <img width="263" height="306"
                src="img/others/ingredients_shape.webp"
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
                        <span className="ingredients-hex" aria-hidden="true">
                          <item.Icon size={40} strokeWidth={1.75} />
                        </span>
                      </div>
                      <div className="ingredients-content">
                        <h3 className="title">{item.title}</h3>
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
