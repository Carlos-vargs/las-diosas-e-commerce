import React from "react";
import { Link } from "react-router-dom";

const SocialLinks = () => {
  const socialLinks = [
    { iconClass: "fab fa-facebook-f", path: "#" },
    { iconClass: "fab fa-twitter", path: "#" },
    { iconClass: "fab fa-instagram", path: "#" },
    { iconClass: "fab fa-linkedin-in", path: "#" },
    { iconClass: "fab fa-youtube", path: "#" },
  ];

  return (
    <ul className="clearfix">
      {socialLinks.map((link, index) => (
        <li key={index}>
          <Link to={link.path} aria-label={link.iconClass.split('fa-').pop()?.replace('-f', '').replace('-in', '')}>
            <i className={link.iconClass}></i>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
