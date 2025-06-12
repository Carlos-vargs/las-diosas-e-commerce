export default function TestimonialSection() {
  return (
    <section
      className="testimonial-area testimonial-bg"
      data-background="img/bg/testimonial_bg.jpg"
    >
      <div className="testimonial-overlay"></div>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xxl-8 col-xl-9 col-lg-11">
            <div className="testimonial-active">
              <div className="testimonial-item text-center">
                <div className="testimonial-rating">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star-half-alt"></i>
                </div>
                <p>
                  “Unirme a la cooperativa ha cambiado mi vida. Ahora puedo
                  vender mi café a un precio justo y apoyar a mi familia
                  mientras cuido el medio ambiente.”
                </p>
                <div className="testimonial-avatar-wrap">
                  <div className="testi-avatar-img">
                    <img src="img/others/testi_avatar01.jpg" alt="img" />
                  </div>
                  <div className="testi-avatar-info">
                    <h5 className="name">María López</h5>
                  </div>
                </div>
              </div>
              <div className="testimonial-item text-center">
                <div className="testimonial-rating">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star-half-alt"></i>
                </div>
                <p>
                  “Gracias a la cooperativa, aprendí a producir miel de alta
                  calidad y a valorar el trabajo en equipo con otras mujeres de
                  mi comunidad.”
                </p>
                <div className="testimonial-avatar-wrap">
                  <div className="testi-avatar-img">
                    <img src="img/others/testi_avatar02.jpg" alt="img" />
                  </div>
                  <div className="testi-avatar-info">
                    <h5 className="name">Ana Martínez</h5>
                  </div>
                </div>
              </div>
              <div className="testimonial-item text-center">
                <div className="testimonial-rating">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star-half-alt"></i>
                </div>
                <p>
                  “La cooperativa me ha dado la oportunidad de aprender sobre
                  prácticas agroecológicas y de sentirme orgullosa de mi trabajo
                  como productora de Jamaica.”
                </p>
                <div className="testimonial-avatar-wrap">
                  <div className="testi-avatar-img">
                    <img src="img/others/testi_avatar03.jpg" alt="img" />
                  </div>
                  <div className="testi-avatar-info">
                    <h5 className="name">Rosa Pérez</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
