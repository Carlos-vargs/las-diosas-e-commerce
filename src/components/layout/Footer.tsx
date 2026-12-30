import React from "react";

const instagramPosts = [
  "img/others/instagram_post01.jpg",
  "img/others/instagram_post02.jpg",
  "img/others/instagram_post03.jpg",
  "img/others/instagram_post04.jpg",
  "img/others/instagram_post05.jpg",
  "img/others/instagram_post06.jpg",
];

const aboutLinks = [
  { text: "Sobre la Empresa", href: "#" },
  { text: "Programa de Afiliados", href: "#" },
  { text: "Historias de Clientes", href: "#" },
  { text: "Programa de Revendedores", href: "#" },
  { text: "Nuestra Tienda", href: "#" },
];

const supportLinks = [
  { text: "Preguntas Frecuentes", href: "#" },
  { text: "Equipo", href: "#" },
  { text: "Contacto", href: "#" },
];

const socialLinks = [
  { href: "#", iconClass: "fab fa-facebook-f" },
  { href: "#", iconClass: "fab fa-twitter" },
  { href: "#", iconClass: "fab fa-instagram" },
  { href: "#", iconClass: "fab fa-linkedin-in" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-area">
      <div className="footer-instagram">
        {/* <div className="container">
          <div className="row g-0 instagram-active">
            {instagramPosts.map((post, index) => (
              <div className="col-2" key={index}>
                <div className="footer-insta-item">
                  <a href={post} className="popup-image">
                    <img src={post} alt="Publicación de Instagram" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
      <div className="footer-top-wrap">
        <div className="container">
          <div className="footer-widgets-wrap">
            <div className="row">
              <div className="col-lg-4 col-md-7">
                <div className="footer-widget">
                  <div className="footer-about">
                    <div className="footer-logo  logo">
                      <a href="#">
                        <img width="480" height="209"
                          src="img/logo/logo.webp"
                          className="bg-white rounded-md"
                          alt="Logo"
                        />
                      </a>
                    </div>
                    <div className="footer-text">
                      <p>
                        Haciendo belleza especialmente relacionada con complot
                        especial preguntas comunes tienden a repetirse a través
                        de publicaciones o consultas estándares varían orem
                        donor command tei.
                      </p>
                    </div>
                    <div className="footer-social">
                      {socialLinks.map((link, index) => (
                        <a href={link.href} key={index} aria-label={link.iconClass.split('fa-').pop()?.replace('-f', '').replace('-in', '')}>
                          <i className={link.iconClass}></i>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-5 col-sm-6">
                <div className="footer-widget">
                  <h3 className="fw-title">Sobre Nosotros</h3>
                  <ul className="list-wrap">
                    {aboutLinks.map((link, index) => (
                      <li key={index}>
                        <a href={link.href}>{link.text}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-lg-2 col-md-5 col-sm-6">
                <div className="footer-widget">
                  <h3 className="fw-title">Soporte</h3>
                  <ul className="list-wrap">
                    {supportLinks.map((link, index) => (
                      <li key={index}>
                        <a href={link.href}>{link.text}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-5">
                <div className="footer-widget">
                  <h3 className="fw-title">CONTÁCTANOS</h3>
                  <div className="footer-contact-wrap">
                    <p>
                      Comunidad El colorado, Municipio Pueblo Nuevo,
                      Departamento Estelí.
                    </p>
                    <ul className="list-wrap">
                      <li className="phone">
                        <i className="fas fa-phone"></i> +505 0000-0000
                      </li>
                      <li className="mail">
                        <i className="fas fa-envelope"></i>{" "}
                        kasamteam@developers.com
                      </li>
                      <li className="website">
                        <i className="fas fa-globe"></i>{" "}
                        www.cooperativa-paz-y-amor.com
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-shape one">
          <img width="88" height="212"
            src="img/others/footer_shape01.webp"
            alt="img"
            className="wow fadeInLeft"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          />
        </div>
        <div className="footer-shape two">
          <img width="104" height="201"
            src="img/others/footer_shape02.webp"
            alt="img"
            className="wow fadeInRight"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          />
        </div>
      </div>
      <div className="copyright-wrap">
        <div className="container">
          <div className="row justify-center align-items-center">
            <div className="copyright-text text-center">
              <p>
                Copyright © {currentYear} Cooperativa Paz y Amor Todos los
                derechos reservados.
              </p>
              <p className="mt-2">
                Desarrollado con <span style={{ color: "red" }}>❤️</span> por
                Kasam Dev Team
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
