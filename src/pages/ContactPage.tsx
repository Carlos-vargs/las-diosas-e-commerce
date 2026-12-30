import { useEffect, useState, type FormEvent } from "react";

const ContactPage = () => {
  const [sent, setSent] = useState(false);

  // Demo only: confirm to the visitor without sending anything.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  };
  useEffect(() => {
    const previous = document.title;
    document.title = "Contáctanos | Coopamujer R.L.";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <main className="main-area fix">
      <section className="breadcrumb-area bg-[url(/img/bg/video_bg.webp)] breadcrumb-bg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10">
              <div className="breadcrumb-content text-center">
                <h1 className="title">Contáctanos</h1>
                <nav aria-label="Breadcrumbs" className="breadcrumb-trail">
                  <ul className="breadcrumb">
                    <li className="breadcrumb-item trail-item trail-begin">
                      <a href="/">
                        <span>Inicio</span>
                      </a>
                    </li>
                    <li className="breadcrumb-item trail-item trail-end">
                      <span>Contáctanos</span>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
        <div className="video-shape one">
          <img width="136" height="131" src="/img/others/video_shape01.webp" alt="shape" />
        </div>
        <div className="video-shape two">
          <img width="133" height="211" src="/img/others/video_shape02.webp" alt="shape" />
        </div>
      </section>

      <section className="contact-area">
        <div className="container">
          <div className="contact-box-wrapper">
            <div className="row justify-content-center">
              <div className="col-lg-4 col-md-6 col-sm-9">
                <div className="contact-box">
                  <div className="contact-icon">
                    <span className="overlay-icon">
                      <i className="fas fa-check"></i>
                    </span>
                    <i className="far fa-map"></i>
                  </div>
                  <div className="contact-content">
                    <h2 className="title">Dirección de las instalaciones</h2>
                    <p className="contact-desc">
                      Pueblo Nuevo, Esteli, Nicaragüa
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-9">
                <div className="contact-box">
                  <div className="contact-icon">
                    <span className="overlay-icon">
                      <i className="fas fa-check"></i>
                    </span>
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="contact-content">
                    <h2 className="title">Teléfono</h2>
                    <p className="contact-desc">
                      (+505) 0000-0000 <br /> (+505) 0000-0000
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-9">
                <div className="contact-box">
                  <div className="contact-icon">
                    <span className="overlay-icon">
                      <i className="fas fa-check"></i>
                    </span>
                    <i className="fas fa-globe"></i>
                  </div>
                  <div className="contact-content">
                    <h2 className="title">Conexión web</h2>
                    <p className="contact-desc">
                      cooperativapazyamor@gmail.com <br />{" "}
                      cooperativa-paz-y-amor.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-form-area">
        <div className="container">
          <div className="row">
            <div className="col-xl-6">
              <div id="contact-map">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-86.5420%2C13.2654%2C-86.5220%2C13.2793&layer=mapnik&marker=13.2723533%2C-86.5319933"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa de ubicación"
                ></iframe>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="contact-form-wrap">
                <div className="section-title mb-50">
                  <p className="sub-title">.. solicita información ..</p>
                  <h2 className="title">
                    Pregunta lo que <br /> quieras saber
                  </h2>
                </div>
                <form
                  id="contact-form"
                  onSubmit={handleSubmit}
                  className="contact-form"
                  data-toggle="validator"
                >
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-grp">
                        <label>Nombre completo</label>
                        <input
                          type="text"
                          id="full-name"
                          placeholder="Escribe aquí"
                          required
                          data-error="El nombre es obligatorio."
                        />
                        <div className="help-block with-errors"></div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-grp">
                        <label>Correo electrónico</label>
                        <input
                          type="email"
                          id="email"
                          placeholder="Escribe aquí"
                          required
                          data-error="El correo es obligatorio."
                        />
                        <div className="help-block with-errors"></div>
                      </div>
                    </div>
                  </div>
                  <select
                    className="form-select"
                    aria-label="Selecciona un asunto"
                  >
                    <option selected disabled>
                      Selecciona un asunto **
                    </option>
                    <option value="1">Entrega y pedidos</option>
                    <option value="2">Dieta y ejercicio</option>
                    <option value="3">Marketing y prensa</option>
                    <option value="4">Comparte tu éxito</option>
                    <option value="5">Mayoristas y devoluciones</option>
                  </select>
                  <div className="form-grp">
                    <label>Mensaje</label>
                    <textarea
                      name="message"
                      id="message"
                      placeholder="Escribe aquí"
                      required
                      data-error="El mensaje es obligatorio."
                    ></textarea>
                    <div className="help-block with-errors"></div>
                  </div>
                  <div className="form-btn">
                    <button type="submit" className="btn">
                      enviar solicitud
                    </button>
                  </div>
                  <div className="messages mt-3" role="status">
                    {sent && "¡Gracias! Tu solicitud fue enviada."}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
