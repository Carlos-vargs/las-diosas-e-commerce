import React from "react";
import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";
import { MenuItem } from "../../types/general";

export default function Header() {
  const menuItems: MenuItem[] = [
    {
      label: "Inicio",
      path: "/",
      // subMenu: [
      //   { label: "Inicio Uno", path: "/" },
      //   { label: "Inicio Dos", path: "/home-two" },
      //   { label: "Inicio Tres", path: "/home-three" },
      // ],
    },
    { label: "Características", path: "#features" },
    { label: "Productos", path: "#products" },
    { label: "Ingredientes", path: "#ingredient" },
    { label: "Precios", path: "#pricing" },
    // { label: "Contáctanos", path: "#contact" },
  ];

  return (
    <header id="home">
      <div id="header-top-fixed"></div>
      <div id="sticky-header" className="menu-area">
        <div className="container custom-container mx-auto px-4">
          <div className="row flex flex-wrap">
            <div className="col-12 w-full">
              <div className="menu-wrap">
                <nav className="menu-nav">
                  <div className="logo">
                    <Link to="/">
                      <img width="480" height="209"
                        className="h-20 w-auto"
                        src="img/logo/logo.webp"
                        alt="Logo"
                      />
                    </Link>
                  </div>
                  <div className="navbar-wrap main-menu hidden xl:flex">
                    <ul className="navigation flex">
                      {menuItems.map((item, index) => (
                        <li
                          key={index}
                          className={
                            item.subMenu
                              ? "menu-item-has-children relative"
                              : ""
                          }
                        >
                          <a href={item.path} className="section-link">
                            {item.label}
                          </a>
                          {item.subMenu && (
                            <ul className="sub-menu absolute bg-white shadow-lg mt-2">
                              {item.subMenu.map((subItem, subIndex) => (
                                <li key={subIndex}>
                                  <Link to={subItem.path}>{subItem.label}</Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="header-action">
                    <ul className="flex justify-between">
                      <li>
                        {/* <Link to="#">
                          <i className="flaticon-search"></i>
                        </Link> */}
                        <div className="header-btn hidden xl:flex">
                          <a href="/contactanos" className="tg-btn">
                            contactanos
                          </a>
                        </div>
                      </li>
                      <li className="block xl:hidden">
                        <div className="menu-btn">
                          <i className="flaticon-layout"></i>
                        </div>
                      </li>
                    </ul>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
        <div className="mobile-menu">
          <nav className="menu-box">
            <div className="close-btn">
              <i className="fas fa-times"></i>
            </div>
            <div className="nav-logo">
              <Link to="/">
                <img width="480" height="209" src="img/logo/logo.webp" alt="" />
              </Link>
            </div>
            <div className="menu-outer">
              {/* Menu pending implementation */}
            </div>
            <div className="social-links">
              <SocialLinks />
            </div>
          </nav>
        </div>
        <div className="menu-backdrop"></div>
      </div>
    </header>
  );
}
